"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { randomUUID } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { checkoutSchema, fieldErrors } from "@/lib/validation";
import { resolveShipping } from "@/lib/shipping";
import { validateCoupon } from "@/lib/coupon";
import { queueTemplateEmail } from "@/lib/email";
import { roundMoney, toNumber } from "@/lib/money";
import type { FormState } from "@/actions/public";
import { getSettings, settingBool } from "@/lib/settings";

function nextOrderNumber(year: number, sequence: number) {
  return `MFA-${year}-${String(sequence).padStart(4, "0")}`;
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character] ?? character,
  );
}

export async function placeOrder(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = checkoutSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    line1: formData.get("line1"),
    line2: formData.get("line2") ?? "",
    postalCode: formData.get("postalCode"),
    city: formData.get("city"),
    province: formData.get("province"),
    country: formData.get("country") || "ES",
    notes: formData.get("notes") ?? "",
    paymentMethodCode: formData.get("paymentMethodCode"),
    acceptTerms: formData.get("acceptTerms"),
    acceptPrivacy: formData.get("acceptPrivacy"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: "Revisa los datos marcados antes de confirmar el pedido.",
      errors: fieldErrors(parsed.error),
    };
  }

  const data = parsed.data;
  const store = await cookies();
  const cartToken = store.get("meravia_cart")?.value;
  if (!cartToken) {
    return { ok: false, message: "Tu cesta está vacía o ha caducado." };
  }

  const cart = await prisma.cart.findUnique({
    where: { token: cartToken },
    include: {
      items: {
        include: {
          variant: { include: { product: { include: { images: true } } } },
        },
      },
    },
  });

  if (!cart || cart.items.length === 0) {
    return { ok: false, message: "Tu cesta está vacía o ha caducado." };
  }

  const regulatedAllowed = settingBool(await getSettings(), "commerce.allowRegulatedSale");
  for (const item of cart.items) {
    if (!item.variant.product.saleEnabled || (item.variant.product.prescriptionRequired && !regulatedAllowed)) {
      return {
        ok: false,
        message:
          "La cesta contiene un producto informativo que no se puede adquirir online. Elimínalo para continuar.",
      };
    }
    if (item.variant.stock < item.quantity) {
      return {
        ok: false,
        message: `No hay stock suficiente de ${item.variant.product.name} (${item.variant.name}).`,
      };
    }
  }

  const subtotal = roundMoney(
    cart.items.reduce((total, item) => total + toNumber(item.variant.price) * item.quantity, 0),
  );

  let discountTotal = 0;
  let couponCode: string | null = null;
  const couponCookie = store.get("meravia_coupon")?.value;
  if (couponCookie) {
    const coupon = await validateCoupon(couponCookie, subtotal);
    if (coupon.ok) {
      discountTotal = coupon.discount;
      couponCode = coupon.code;
    }
  }

  const shipping = await resolveShipping({
    country: data.country,
    province: data.province,
    postalCode: data.postalCode,
    subtotal: roundMoney(subtotal - discountTotal),
  });

  const paymentMethod = await prisma.paymentMethod.findUnique({
    where: { code: data.paymentMethodCode },
  });
  if (!paymentMethod || !paymentMethod.isActive) {
    return { ok: false, message: "El método de pago seleccionado no está disponible." };
  }

  const total = roundMoney(subtotal - discountTotal + shipping.price);
  const year = new Date().getFullYear();

  const lastOrder = await prisma.order.findFirst({
    where: { orderNumber: { startsWith: `MFA-${year}-` } },
    orderBy: { orderNumber: "desc" },
    select: { orderNumber: true },
  });
  let sequence = lastOrder ? Number(lastOrder.orderNumber.split("-").pop()) + 1 : 1;

  let createdToken: string | null = null;

  for (let attempt = 0; attempt < 6 && !createdToken; attempt++) {
    const orderNumber = nextOrderNumber(year, sequence + attempt);
    const token = randomUUID().replaceAll("-", "").slice(0, 24);

    try {
      const order = await prisma.$transaction(async (tx) => {
        const customer = await tx.customer.upsert({
          where: { email: data.email.toLowerCase() },
          update: {
            firstName: data.firstName,
            lastName: data.lastName,
            phone: data.phone,
          },
          create: {
            email: data.email.toLowerCase(),
            firstName: data.firstName,
            lastName: data.lastName,
            phone: data.phone,
          },
        });

        for (const item of cart.items) {
          const updated = await tx.productVariant.updateMany({
            where: { id: item.variantId, stock: { gte: item.quantity } },
            data: { stock: { decrement: item.quantity } },
          });
          if (updated.count === 0) {
            throw new Error(`OUT_OF_STOCK:${item.variant.product.name}`);
          }
          await tx.inventory.updateMany({
            where: { variantId: item.variantId },
            data: { quantity: { decrement: item.quantity } },
          });
        }

        const created = await tx.order.create({
          data: {
            orderNumber,
            token,
            type: "COMMERCE",
            status: "NEW",
            paymentStatus: "PENDING",
            shippingStatus: "PENDING",
            customerId: customer.id,
            email: data.email.toLowerCase(),
            firstName: data.firstName,
            lastName: data.lastName,
            phone: data.phone,
            shippingLine1: data.line1,
            shippingLine2: data.line2 || null,
            shippingPostalCode: data.postalCode,
            shippingCity: data.city,
            shippingProvince: data.province,
            shippingCountry: data.country,
            notes: data.notes || null,
            subtotal,
            shippingTotal: shipping.price,
            discountTotal,
            taxTotal: 0,
            total,
            currency: "EUR",
            paymentMethodId: paymentMethod.id,
            shippingMethodId: shipping.methodId,
            shippingZoneId: shipping.zoneId,
            couponCode,
            items: {
              create: cart.items.map((item) => ({
                productId: item.variant.productId,
                variantId: item.variantId,
                productName: item.variant.product.name,
                variantName: item.variant.name,
                sku: item.variant.sku,
                unitPrice: item.variant.price,
                quantity: item.quantity,
                total: roundMoney(toNumber(item.variant.price) * item.quantity),
                productSnapshot: {
                  name: item.variant.product.name,
                  slug: item.variant.product.slug,
                  variant: item.variant.name,
                  sku: item.variant.sku,
                  image: item.variant.product.images[0]?.url ?? null,
                  category: item.variant.product.categoryId,
                },
              })),
            },
            history: {
              create: {
                status: "NEW",
                note: "Pedido creado desde la tienda online.",
                createdBy: "storefront",
              },
            },
            transactions: {
              create: {
                paymentMethodId: paymentMethod.id,
                amount: total,
                status: "PENDING",
                provider: paymentMethod.type === "COD" ? "cod" : paymentMethod.code,
              },
            },
          },
        });

        if (couponCode) {
          await tx.discount.update({
            where: { code: couponCode },
            data: { usedCount: { increment: 1 } },
          });
        }

        await tx.cartItem.deleteMany({ where: { cartId: cart.id } });

        await tx.address.create({
          data: {
            customerId: customer.id,
            label: "Entrega",
            firstName: data.firstName,
            lastName: data.lastName,
            line1: data.line1,
            line2: data.line2 || null,
            postalCode: data.postalCode,
            city: data.city,
            province: data.province,
            country: data.country,
            phone: data.phone,
          },
        });

        return created;
      });

      createdToken = order.token;

      await queueTemplateEmail({
        to: order.email,
        templateKey: "order-confirmation",
        vars: {
          firstName: order.firstName,
          orderNumber: order.orderNumber,
          total: `${total.toFixed(2)} €`,
          status: "Nuevo",
        },
      });

      await queueTemplateEmail({
        to: process.env.SEED_ADMIN_EMAIL || "saludonnet@saludonnet24.es",
        templateKey: "admin-new-order",
        vars: {
          orderNumber: order.orderNumber,
          customerName: escapeHtml(`${order.firstName} ${order.lastName}`),
          customerEmail: escapeHtml(order.email),
          customerPhone: escapeHtml(order.phone),
          shippingAddress: [
            order.shippingLine1,
            order.shippingLine2,
            `${order.shippingPostalCode} ${order.shippingCity}`,
            order.shippingProvince,
            order.shippingCountry,
          ]
            .filter((line): line is string => Boolean(line))
            .map((line) => escapeHtml(line))
            .join("<br>"),
          notes: escapeHtml(order.notes || "Sin observaciones"),
          paymentMethod: escapeHtml(paymentMethod.name),
          itemsHtml: cart.items
            .map((item) => {
              const lineTotal = roundMoney(toNumber(item.variant.price) * item.quantity);
              return `<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb">${escapeHtml(item.variant.product.name)}<br><small>${escapeHtml(item.variant.name)} · SKU: ${escapeHtml(item.variant.sku)}</small></td><td style="padding:8px;border-bottom:1px solid #e5e7eb;text-align:center">${item.quantity}</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;text-align:right">${lineTotal.toFixed(2)} €</td></tr>`;
            })
            .join(""),
          subtotal: `${subtotal.toFixed(2)} €`,
          shipping: `${shipping.price.toFixed(2)} €`,
          discount: `${discountTotal.toFixed(2)} €`,
          total: `${total.toFixed(2)} €`,
        },
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (message.startsWith("OUT_OF_STOCK:")) {
        return {
          ok: false,
          message: `No hay stock suficiente de ${message.replace("OUT_OF_STOCK:", "")}.`,
        };
      }
      if (message.includes("Unique constraint") || message.includes("orderNumber")) {
        sequence += 1;
        continue;
      }
      console.error("[checkout] order creation failed", error);
      return {
        ok: false,
        message:
          "No hemos podido crear el pedido. Inténtalo de nuevo en unos instantes o escríbenos a infosaludonnet@saludonnet24.es.",
      };
    }
  }

  if (!createdToken) {
    return { ok: false, message: "No hemos podido asignar un número de pedido. Inténtalo de nuevo." };
  }

  store.delete("meravia_coupon");
  redirect(`/pedido/${createdToken}?nuevo=1`);
}
