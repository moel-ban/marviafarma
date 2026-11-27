"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { randomUUID } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { summarizeCart } from "@/lib/cart";
import { validateCoupon } from "@/lib/coupon";
import { cartItemSchema, updateCartItemSchema } from "@/lib/validation";
import { getSettings, settingBool } from "@/lib/settings";

const CART_COOKIE = "meravia_cart";
const COUPON_COOKIE = "meravia_coupon";

async function getOrCreateCart() {
  const store = await cookies();
  const token = store.get(CART_COOKIE)?.value;

  if (token) {
    const existing = await prisma.cart.findUnique({ where: { token } });
    if (existing) return existing;
  }

  const newToken = randomUUID();
  const cart = await prisma.cart.create({ data: { token: newToken } });
  store.set(CART_COOKIE, newToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });
  return cart;
}

async function cartIdFromCookie() {
  const store = await cookies();
  const token = store.get(CART_COOKIE)?.value;
  if (!token) return null;
  const cart = await prisma.cart.findUnique({ where: { token } });
  return cart?.id ?? null;
}

function revalidateCartPaths() {
  revalidatePath("/");
  revalidatePath("/carrito");
  revalidatePath("/checkout");
  revalidatePath("/parafarmacia");
}

export async function addToCart(raw: { variantId: string; quantity?: number }) {
  const parsed = cartItemSchema.safeParse(raw);
  if (!parsed.success) return { ok: false as const, message: "Cantidad no válida" };

  const variant = await prisma.productVariant.findUnique({
    where: { id: parsed.data.variantId },
    include: { product: true },
  });

  if (!variant || !variant.active) {
    return { ok: false as const, message: "La presentación no está disponible" };
  }
  const regulatedAllowed = settingBool(await getSettings(), "commerce.allowRegulatedSale");
  if (!variant.product.saleEnabled || (variant.product.prescriptionRequired && !regulatedAllowed)) {
    return {
      ok: false as const,
      message:
        "Este producto es informativo y no se puede adquirir online. Consulta la ficha o contacta con nosotros.",
    };
  }
  if (variant.product.status !== "ACTIVE") {
    return { ok: false as const, message: "El producto no está disponible" };
  }
  if (variant.stock < parsed.data.quantity) {
    return { ok: false as const, message: "No hay unidades suficientes en stock" };
  }

  const cart = await getOrCreateCart();
  const existing = await prisma.cartItem.findUnique({
    where: { cartId_variantId: { cartId: cart.id, variantId: variant.id } },
  });

  const nextQuantity = (existing?.quantity ?? 0) + parsed.data.quantity;
  if (nextQuantity > variant.stock) {
    return { ok: false as const, message: `Solo quedan ${variant.stock} unidades` };
  }
  if (nextQuantity > 10) {
    return { ok: false as const, message: "Máximo 10 packs por producto" };
  }

  if (existing) {
    await prisma.cartItem.update({ where: { id: existing.id }, data: { quantity: nextQuantity } });
  } else {
    await prisma.cartItem.create({
      data: { cartId: cart.id, variantId: variant.id, quantity: parsed.data.quantity },
    });
  }

  const updated = await prisma.cart.findUnique({
    where: { id: cart.id },
    include: {
      items: {
        include: {
          variant: { include: { product: { include: { images: true, category: true } } } },
        },
      },
    },
  });
  const summary = summarizeCart(updated as never);
  revalidateCartPaths();
  return { ok: true as const, message: "Añadido a la cesta", count: summary.count };
}

export async function updateCartItem(raw: { itemId: string; quantity: number }) {
  const parsed = updateCartItemSchema.safeParse(raw);
  if (!parsed.success) return { ok: false as const, message: "Cantidad no válida" };

  const cartId = await cartIdFromCookie();
  if (!cartId) return { ok: false as const, message: "La cesta ha caducado" };

  const item = await prisma.cartItem.findFirst({
    where: { id: parsed.data.itemId, cartId },
    include: { variant: true },
  });
  if (!item) return { ok: false as const, message: "Producto no encontrado en la cesta" };

  const max = Math.min(10, item.variant.stock);
  if (parsed.data.quantity > max) {
    return { ok: false as const, message: `Máximo disponible: ${max}` };
  }

  await prisma.cartItem.update({
    where: { id: item.id },
    data: { quantity: parsed.data.quantity },
  });
  revalidateCartPaths();
  return { ok: true as const, message: "Cesta actualizada" };
}

export async function removeCartItem(itemId: string) {
  const cartId = await cartIdFromCookie();
  if (!cartId) return { ok: false as const, message: "La cesta ha caducado" };
  await prisma.cartItem.deleteMany({ where: { id: itemId, cartId } });
  revalidateCartPaths();
  return { ok: true as const, message: "Producto eliminado" };
}

export async function clearCart() {
  const cartId = await cartIdFromCookie();
  if (cartId) await prisma.cartItem.deleteMany({ where: { cartId } });
  revalidateCartPaths();
  return { ok: true as const, message: "Cesta vaciada" };
}

export async function applyCoupon(rawCode: string, subtotal: number) {
  const result = await validateCoupon(rawCode, subtotal);
  if (!result.ok) return result;
  const store = await cookies();
  store.set(COUPON_COOKIE, result.code, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 6,
    path: "/",
  });
  revalidateCartPaths();
  return result;
}

export async function removeCoupon() {
  const store = await cookies();
  store.delete(COUPON_COOKIE);
  revalidateCartPaths();
  return { ok: true as const };
}

export async function clearCartAction() {
  await clearCart();
}

export async function getCouponCode() {
  const store = await cookies();
  return store.get(COUPON_COOKIE)?.value ?? null;
}
