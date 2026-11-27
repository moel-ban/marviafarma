"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { can, logAudit, requireAdmin } from "@/lib/auth-guard";
import { queueTemplateEmail } from "@/lib/email";
import {
  blogSchema,
  categorySchema,
  faqSchema,
  firstError,
  productSchema,
  userSchema,
} from "@/lib/validation";
import { roundMoney } from "@/lib/money";
import type { FormState } from "@/actions/public";
export type { FormState } from "@/actions/public";

const ok = (message: string): FormState => ({ ok: true, message });
const fail = (message: string): FormState => ({ ok: false, message });

async function guard(permission: string) {
  const ctx = await requireAdmin();
  if (!can(ctx, permission)) redirect("/admin?error=permiso");
  return ctx;
}

function prismaMessage(error: unknown, fallback: string) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      const target = Array.isArray(error.meta?.target) ? error.meta?.target.join(", ") : "un campo único";
      return `Ya existe un registro con el mismo valor en ${target}.`;
    }
    if (error.code === "P2003") {
      return "No se puede completar la operación porque hay registros relacionados.";
    }
    if (error.code === "P2025") {
      return "El registro ya no existe.";
    }
  }
  console.error("[admin]", error);
  return fallback;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/* -------------------------------------------------------------------------- */
/*                                   Products                                 */
/* -------------------------------------------------------------------------- */

type VariantInput = {
  name: string;
  sku: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  units: number;
  active: boolean;
};

type AttributeInput = { name: string; value: string };

function parseVariants(raw: string): VariantInput[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((item) => {
      const record = item as Record<string, unknown>;
      return {
        name: String(record.name ?? "").trim(),
        sku: String(record.sku ?? "").trim().toUpperCase(),
        price: Number(record.price),
        compareAtPrice:
          record.compareAtPrice === "" || record.compareAtPrice === null || record.compareAtPrice === undefined
            ? null
            : Number(record.compareAtPrice),
        stock: Number(record.stock ?? 0),
        units: Number(record.units ?? 1),
        active: record.active !== false,
      };
    })
    .filter(
      (variant) =>
        variant.name.length > 0 &&
        variant.sku.length > 0 &&
        Number.isFinite(variant.price) &&
        variant.price >= 0,
    );
}

function parseAttributes(raw: string): AttributeInput[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => {
        const record = item as Record<string, unknown>;
        return { name: String(record.name ?? "").trim(), value: String(record.value ?? "").trim() };
      })
      .filter((item) => item.name && item.value);
  } catch {
    return [];
  }
}

export async function saveProduct(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await guard("products.write");
  const id = String(formData.get("id") ?? "");
  const parsed = productSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    categoryId: formData.get("categoryId"),
    secondaryCategoryId: formData.get("secondaryCategoryId") ?? "",
    sku: formData.get("sku"),
    shortDescription: formData.get("shortDescription") ?? "",
    description: formData.get("description") ?? "",
    longDescription: formData.get("longDescription") ?? "",
    ingredients: formData.get("ingredients") ?? "",
    concentration: formData.get("concentration") ?? "",
    format: formData.get("format") ?? "",
    manufacturer: formData.get("manufacturer") ?? "",
    status: formData.get("status") ?? "DRAFT",
    visibility: formData.get("visibility") ?? "PUBLIC",
    featured: formData.get("featured") ?? undefined,
    saleEnabled: formData.get("saleEnabled") ?? undefined,
    prescriptionRequired: formData.get("prescriptionRequired") ?? undefined,
    badge: formData.get("badge") ?? "",
    seoTitle: formData.get("seoTitle") ?? "",
    seoDescription: formData.get("seoDescription") ?? "",
    imageUrl: formData.get("imageUrl") ?? "",
    variants: formData.get("variants") ?? "",
    attributes: formData.get("attributes") ?? "",
  });

  if (!parsed.success) return fail(firstError(parsed.error));
  const data = parsed.data;
  const variants = parseVariants(data.variants);
  if (variants.length === 0) {
    return fail("Añade al menos una presentación con nombre, SKU y precio válidos.");
  }
  const attributes = parseAttributes(data.attributes ?? "");

  const base = {
    name: data.name,
    slug: data.slug,
    categoryId: data.categoryId,
    secondaryCategoryId: data.secondaryCategoryId || null,
    sku: data.sku,
    shortDescription: data.shortDescription || null,
    description: data.description || null,
    longDescription: data.longDescription || null,
    ingredients: data.ingredients || null,
    concentration: data.concentration || null,
    format: data.format || null,
    manufacturer: data.manufacturer || null,
    status: data.status,
    visibility: data.visibility,
    featured: data.featured === "on",
    saleEnabled: data.saleEnabled === "on",
    prescriptionRequired: data.prescriptionRequired === "on",
    badge: data.badge || null,
    seoTitle: data.seoTitle || null,
    seoDescription: data.seoDescription || null,
    canonicalUrl: `/parafarmacia/${data.slug}`,
  };

  let savedId: string | null = null;
  try {
    const product = await prisma.$transaction(async (tx) => {
      const saved = id
        ? await tx.product.update({ where: { id }, data: base })
        : await tx.product.create({ data: base });

      if (data.imageUrl) {
        await tx.productImage.deleteMany({ where: { productId: saved.id } });
        await tx.productImage.create({
          data: {
            productId: saved.id,
            url: data.imageUrl,
            alt: data.name,
            position: 0,
            width: 800,
            height: 800,
          },
        });
      }

      await tx.productAttribute.deleteMany({ where: { productId: saved.id } });
      if (attributes.length > 0) {
        await tx.productAttribute.createMany({
          data: attributes.map((attribute, index) => ({
            productId: saved.id,
            name: attribute.name,
            value: attribute.value,
            position: index,
          })),
        });
      }

      for (let index = 0; index < variants.length; index++) {
        const variant = variants[index];
        await tx.productVariant.upsert({
          where: { sku: variant.sku },
          update: {
            productId: saved.id,
            name: variant.name,
            price: variant.price,
            compareAtPrice: variant.compareAtPrice,
            stock: variant.stock,
            units: variant.units,
            active: variant.active,
            position: index,
            stockStatus:
              variant.stock <= 0 ? "OUT_OF_STOCK" : variant.stock <= 5 ? "LOW_STOCK" : "IN_STOCK",
          },
          create: {
            productId: saved.id,
            name: variant.name,
            sku: variant.sku,
            price: variant.price,
            compareAtPrice: variant.compareAtPrice,
            stock: variant.stock,
            units: variant.units,
            active: variant.active,
            position: index,
            stockStatus:
              variant.stock <= 0 ? "OUT_OF_STOCK" : variant.stock <= 5 ? "LOW_STOCK" : "IN_STOCK",
          },
        });
      }

      await tx.productVariant.deleteMany({
        where: { productId: saved.id, sku: { notIn: variants.map((variant) => variant.sku) } },
      });

      return saved;
    });

    await logAudit({
      actorId: ctx.adminId,
      action: id ? "product.update" : "product.create",
      entity: "Product",
      entityId: product.id,
      metadata: { name: product.name, slug: product.slug },
    });

    savedId = product.id;
  } catch (error) {
    return fail(prismaMessage(error, "No se ha podido guardar el producto."));
  }

  revalidatePath("/admin/productos");
  revalidatePath("/parafarmacia");
  revalidatePath(`/parafarmacia/${data.slug}`);
  redirect(`/admin/productos/${savedId}?ok=1`);
}

export async function deleteProduct(formData: FormData) {
  const ctx = await guard("products.delete");
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  try {
    const product = await prisma.product.delete({ where: { id } });
    await logAudit({
      actorId: ctx.adminId,
      action: "product.delete",
      entity: "Product",
      entityId: id,
      metadata: { name: product.name },
    });
  } catch (error) {
    console.error("[admin] delete product", error);
  }
  revalidatePath("/admin/productos");
  revalidatePath("/parafarmacia");
}

export async function duplicateProduct(formData: FormData) {
  const ctx = await guard("products.write");
  const id = String(formData.get("id") ?? "");
  const source = await prisma.product.findUnique({
    where: { id },
    include: { variants: true, attributes: true, images: true },
  });
  if (!source) return;
  const suffix = Date.now().toString(36).slice(-4);
  try {
    await prisma.product.create({
      data: {
        name: `${source.name} (copia)`,
        slug: `${source.slug}-${suffix}`,
        categoryId: source.categoryId,
        secondaryCategoryId: source.secondaryCategoryId,
        sku: `${source.sku}-${suffix}`,
        shortDescription: source.shortDescription,
        description: source.description,
        longDescription: source.longDescription,
        ingredients: source.ingredients,
        concentration: source.concentration,
        format: source.format,
        manufacturer: source.manufacturer,
        prescriptionRequired: source.prescriptionRequired,
        saleEnabled: source.saleEnabled,
        status: "DRAFT",
        visibility: source.visibility,
        featured: false,
        badge: source.badge,
        seoTitle: source.seoTitle,
        seoDescription: source.seoDescription,
        images: {
          create: source.images.map((image, index) => ({
            url: image.url,
            alt: image.alt,
            position: index,
            width: image.width,
            height: image.height,
          })),
        },
        attributes: {
          create: source.attributes.map((attribute, index) => ({
            name: attribute.name,
            value: attribute.value,
            position: index,
          })),
        },
        variants: {
          create: source.variants.map((variant, index) => ({
            name: variant.name,
            sku: `${variant.sku}-${suffix}`,
            price: variant.price,
            compareAtPrice: variant.compareAtPrice,
            stock: variant.stock,
            units: variant.units,
            position: index,
            active: variant.active,
            stockStatus: variant.stockStatus,
          })),
        },
      },
    });
    await logAudit({
      actorId: ctx.adminId,
      action: "product.duplicate",
      entity: "Product",
      entityId: source.id,
      metadata: { name: source.name },
    });
  } catch (error) {
    console.error("[admin] duplicate product", error);
  }
  revalidatePath("/admin/productos");
}

/* -------------------------------------------------------------------------- */
/*                                  Categories                                */
/* -------------------------------------------------------------------------- */

export async function saveCategory(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await guard("categories.write");
  const id = String(formData.get("id") ?? "");
  const parsed = categorySchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug") || slugify(String(formData.get("name") ?? "")),
    description: formData.get("description") ?? "",
    longDescription: formData.get("longDescription") ?? "",
    position: formData.get("position") ?? 0,
    isActive: formData.get("isActive") ?? undefined,
    showInNavigation: formData.get("showInNavigation") ?? undefined,
    showInCatalog: formData.get("showInCatalog") ?? undefined,
    image: formData.get("image") ?? "",
    seoTitle: formData.get("seoTitle") ?? "",
    seoDescription: formData.get("seoDescription") ?? "",
  });

  if (!parsed.success) return fail(firstError(parsed.error));
  const data = parsed.data;

  try {
    const category = id
      ? await prisma.category.update({
          where: { id },
          data: {
            name: data.name,
            slug: data.slug,
            description: data.description || null,
            longDescription: data.longDescription || null,
            position: data.position,
            isActive: data.isActive === "on",
            showInNavigation: data.showInNavigation === "on",
            showInCatalog: data.showInCatalog === "on",
            image: data.image || null,
            seoTitle: data.seoTitle || null,
            seoDescription: data.seoDescription || null,
          },
        })
      : await prisma.category.create({
          data: {
            name: data.name,
            slug: data.slug,
            description: data.description || null,
            longDescription: data.longDescription || null,
            position: data.position,
            isActive: data.isActive === "on",
            showInNavigation: data.showInNavigation === "on",
            showInCatalog: data.showInCatalog === "on",
            image: data.image || null,
            seoTitle: data.seoTitle || null,
            seoDescription: data.seoDescription || null,
          },
        });

    await logAudit({
      actorId: ctx.adminId,
      action: id ? "category.update" : "category.create",
      entity: "Category",
      entityId: category.id,
      metadata: { name: category.name },
    });
    revalidatePath("/admin/categorias");
    revalidatePath("/", "layout");
    return ok(id ? "Categoría actualizada." : "Categoría creada.");
  } catch (error) {
    return fail(prismaMessage(error, "No se ha podido guardar la categoría."));
  }
}

export async function deleteCategory(formData: FormData) {
  const ctx = await guard("categories.write");
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const products = await prisma.product.count({ where: { categoryId: id } });
  if (products > 0) {
    redirect("/admin/categorias?error=productos");
  }
  try {
    const category = await prisma.category.delete({ where: { id } });
    await logAudit({
      actorId: ctx.adminId,
      action: "category.delete",
      entity: "Category",
      entityId: id,
      metadata: { name: category.name },
    });
  } catch (error) {
    console.error("[admin] delete category", error);
    redirect("/admin/categorias?error=relacionados");
  }
  revalidatePath("/admin/categorias");
  revalidatePath("/", "layout");
}

/* -------------------------------------------------------------------------- */
/*                                    Orders                                  */
/* -------------------------------------------------------------------------- */

const orderStatusEnum = z.enum([
  "NEW",
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
  "REFUNDED",
]);
const paymentStatusEnum = z.enum(["PENDING", "AUTHORIZED", "PAID", "FAILED", "REFUNDED", "CANCELLED"]);
const shippingStatusEnum = z.enum(["PENDING", "PREPARING", "SHIPPED", "DELIVERED", "RETURNED"]);

export async function updateOrder(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await guard("orders.write");
  const orderId = String(formData.get("orderId") ?? "");
  const note = String(formData.get("note") ?? "").trim();
  const parsed = z
    .object({
      status: orderStatusEnum,
      paymentStatus: paymentStatusEnum,
      shippingStatus: shippingStatusEnum,
    })
    .safeParse({
      status: formData.get("status"),
      paymentStatus: formData.get("paymentStatus"),
      shippingStatus: formData.get("shippingStatus"),
    });

  if (!parsed.success) return fail("Selecciona estados válidos.");

  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { items: true } });
  if (!order) return fail("El pedido no existe.");

  try {
    await prisma.$transaction(async (tx) => {
      await tx.order.update({
        where: { id: orderId },
        data: {
          status: parsed.data.status,
          paymentStatus: parsed.data.paymentStatus,
          shippingStatus: parsed.data.shippingStatus,
        },
      });

      await tx.orderStatusHistory.create({
        data: {
          orderId,
          status: parsed.data.status,
          note: note || `Estado actualizado por ${ctx.name}`,
          createdBy: ctx.name,
        },
      });

      const enteringCancellation =
        (parsed.data.status === "CANCELLED" || parsed.data.status === "REFUNDED") &&
        order.status !== "CANCELLED" &&
        order.status !== "REFUNDED";

      if (enteringCancellation) {
        for (const item of order.items) {
          if (item.variantId) {
            await tx.productVariant.update({
              where: { id: item.variantId },
              data: { stock: { increment: item.quantity } },
            });
          }
        }
      }
    });

    await logAudit({
      actorId: ctx.adminId,
      action: "order.status",
      entity: "Order",
      entityId: orderId,
      metadata: {
        orderNumber: order.orderNumber,
        from: order.status,
        to: parsed.data.status,
      },
    });

    if (order.status !== parsed.data.status) {
      await queueTemplateEmail({
        to: order.email,
        templateKey: "order-status-update",
        vars: {
          orderNumber: order.orderNumber,
          status: parsed.data.status,
          name: order.firstName,
        },
        fallbackSubject: `Pedido ${order.orderNumber}: ${parsed.data.status}`,
        fallbackHtml: `<p>Hola {{name}}, tu pedido {{orderNumber}} está ahora en estado {{status}}.</p>`,
      });
    }

    revalidatePath("/admin/pedidos");
    revalidatePath(`/admin/pedidos/${orderId}`);
    revalidatePath(`/pedido/${order.token}`);
    return ok("Pedido actualizado y cliente notificado en la cola de email.");
  } catch (error) {
    return fail(prismaMessage(error, "No se ha podido actualizar el pedido."));
  }
}

export async function addOrderNote(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await guard("orders.write");
  const orderId = String(formData.get("orderId") ?? "");
  const note = String(formData.get("note") ?? "").trim();
  if (note.length < 2) return fail("Escribe una nota.");
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order) return fail("El pedido no existe.");
  await prisma.orderStatusHistory.create({
    data: { orderId, status: order.status, note, createdBy: ctx.name },
  });
  await logAudit({
    actorId: ctx.adminId,
    action: "order.note",
    entity: "Order",
    entityId: orderId,
    metadata: { note },
  });
  revalidatePath(`/admin/pedidos/${orderId}`);
  return ok("Nota añadida al historial.");
}

/* -------------------------------------------------------------------------- */
/*                                    Blog                                    */
/* -------------------------------------------------------------------------- */

export async function saveBlogPost(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await guard("blog.write");
  const id = String(formData.get("id") ?? "");
  const parsed = blogSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug") || slugify(String(formData.get("title") ?? "")),
    excerpt: formData.get("excerpt") ?? "",
    content: formData.get("content"),
    categoryId: formData.get("categoryId") ?? "",
    author: formData.get("author") || "Equipo editorial Meravia Farma",
    image: formData.get("image") ?? "",
    readingTime: formData.get("readingTime") ?? 5,
    status: formData.get("status") ?? "DRAFT",
    featured: formData.get("featured") ?? undefined,
    seoTitle: formData.get("seoTitle") ?? "",
    seoDescription: formData.get("seoDescription") ?? "",
  });

  if (!parsed.success) return fail(firstError(parsed.error));
  const data = parsed.data;

  const payload = {
    title: data.title,
    slug: data.slug,
    excerpt: data.excerpt || null,
    content: data.content,
    categoryId: data.categoryId || null,
    author: data.author,
    image: data.image || null,
    readingTime: data.readingTime,
    status: data.status,
    featured: data.featured === "on",
    seoTitle: data.seoTitle || null,
    seoDescription: data.seoDescription || null,
    canonicalUrl: `/consejos/${data.slug}`,
  };

  let savedId: string | null = null;
  try {
    let post;
    if (id) {
      const existing = await prisma.blogPost.findUnique({ where: { id } });
      post = await prisma.blogPost.update({
        where: { id },
        data: {
          ...payload,
          publishedAt:
            data.status === "PUBLISHED"
              ? existing?.publishedAt ?? new Date()
              : existing?.publishedAt ?? null,
        },
      });
    } else {
      post = await prisma.blogPost.create({
        data: {
          ...payload,
          publishedAt: data.status === "PUBLISHED" ? new Date() : null,
        },
      });
    }

    await logAudit({
      actorId: ctx.adminId,
      action: id ? "blog.update" : "blog.create",
      entity: "BlogPost",
      entityId: post.id,
      metadata: { title: post.title, status: post.status },
    });
    savedId = post.id;
  } catch (error) {
    return fail(prismaMessage(error, "No se ha podido guardar la entrada."));
  }

  revalidatePath("/admin/blog");
  revalidatePath("/consejos");
  redirect(`/admin/blog/${savedId}?ok=1`);
}

export async function deleteBlogPost(formData: FormData) {
  const ctx = await guard("blog.write");
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  try {
    const post = await prisma.blogPost.delete({ where: { id } });
    await logAudit({
      actorId: ctx.adminId,
      action: "blog.delete",
      entity: "BlogPost",
      entityId: id,
      metadata: { title: post.title },
    });
  } catch (error) {
    console.error("[admin] delete blog", error);
  }
  revalidatePath("/admin/blog");
  revalidatePath("/consejos");
}

export async function saveFaq(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await guard("blog.write");
  const id = String(formData.get("id") ?? "");
  const parsed = faqSchema.safeParse({
    question: formData.get("question"),
    answer: formData.get("answer"),
    category: formData.get("category") ?? "general",
    position: formData.get("position") ?? 0,
    isActive: formData.get("isActive") ?? undefined,
  });
  if (!parsed.success) return fail(firstError(parsed.error));
  const data = parsed.data;
  const payload = {
    question: data.question,
    answer: data.answer,
    category: data.category,
    position: data.position,
    isActive: data.isActive === "on",
  };
  const faq = id
    ? await prisma.faq.update({ where: { id }, data: payload })
    : await prisma.faq.create({ data: payload });
  await logAudit({
    actorId: ctx.adminId,
    action: id ? "faq.update" : "faq.create",
    entity: "Faq",
    entityId: faq.id,
  });
  revalidatePath("/admin/blog");
  revalidatePath("/ayuda");
  return ok(id ? "Pregunta actualizada." : "Pregunta creada.");
}

export async function deleteFaq(formData: FormData) {
  await guard("blog.write");
  const id = String(formData.get("id") ?? "");
  if (id) await prisma.faq.delete({ where: { id } });
  revalidatePath("/admin/blog");
  revalidatePath("/ayuda");
}

/* -------------------------------------------------------------------------- */
/*                                  Settings                                  */
/* -------------------------------------------------------------------------- */

export async function saveSettings(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await guard("settings.write");
  const rows = await prisma.siteSetting.findMany();
  let updated = 0;

  for (const row of rows) {
    const field = `setting_${row.key}`;
    if (!formData.has(field)) continue;
    const values = formData.getAll(field).map(String);
    const value: unknown =
      row.type === "boolean" ? values.includes("on") : values[values.length - 1] ?? "";
    await prisma.siteSetting.update({ where: { key: row.key }, data: { value: value as never } });
    updated++;
  }

  await logAudit({
    actorId: ctx.adminId,
    action: "settings.update",
    entity: "SiteSetting",
    metadata: { updated },
  });

  revalidatePath("/", "layout");
  revalidatePath("/admin/ajustes");
  return ok(`Configuración guardada (${updated} ajustes).`);
}

export async function saveShipping(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await guard("shipping.write");
  const zones = await prisma.shippingZone.findMany({ include: { methods: true } });
  let updated = 0;

  for (const zone of zones) {
    const name = formData.get(`zone_${zone.id}_name`);
    if (name !== null) {
      await prisma.shippingZone.update({
        where: { id: zone.id },
        data: { name: String(name), isActive: formData.get(`zone_${zone.id}_active`) === "on" },
      });
      updated++;
    }
    for (const method of zone.methods) {
      const methodName = formData.get(`method_${method.id}_name`);
      if (methodName === null) continue;
      const freeRaw = String(formData.get(`method_${method.id}_freeThreshold`) ?? "").trim();
      await prisma.shippingMethod.update({
        where: { id: method.id },
        data: {
          name: String(methodName),
          description: String(formData.get(`method_${method.id}_description`) ?? "") || null,
          price: roundMoney(Number(formData.get(`method_${method.id}_price`) ?? method.price)),
          freeThreshold: freeRaw === "" ? null : roundMoney(Number(freeRaw)),
          estimatedDelivery:
            String(formData.get(`method_${method.id}_estimatedDelivery`) ?? "") || null,
          isActive: formData.get(`method_${method.id}_active`) === "on",
        },
      });
      updated++;
    }
  }

  await logAudit({
    actorId: ctx.adminId,
    action: "shipping.update",
    entity: "ShippingMethod",
    metadata: { updated },
  });
  revalidatePath("/admin/ajustes");
  revalidatePath("/envios");
  return ok(`Tarifas de envío guardadas (${updated} registros).`);
}

export async function createShippingMethod(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await guard("shipping.write");
  const zoneId = String(formData.get("zoneId") ?? "");
  const code = String(formData.get("code") ?? "").trim().toLowerCase();
  const name = String(formData.get("name") ?? "").trim();
  if (!zoneId || !code || !name) return fail("Completa zona, código y nombre.");
  try {
    await prisma.shippingMethod.create({
      data: {
        zoneId,
        code,
        name,
        description: String(formData.get("description") ?? "") || null,
        price: roundMoney(Number(formData.get("price") ?? 0)),
        freeThreshold: formData.get("freeThreshold")
          ? roundMoney(Number(formData.get("freeThreshold")))
          : null,
        estimatedDelivery: String(formData.get("estimatedDelivery") ?? "") || null,
        position: 10,
      },
    });
  } catch (error) {
    return fail(prismaMessage(error, "No se ha podido crear el método de envío."));
  }
  await logAudit({ actorId: ctx.adminId, action: "shipping.create", entity: "ShippingMethod" });
  revalidatePath("/admin/ajustes");
  revalidatePath("/envios");
  return ok("Método de envío creado.");
}

export async function savePaymentMethods(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await guard("payments.write");
  const methods = await prisma.paymentMethod.findMany();
  let updated = 0;
  for (const method of methods) {
    const name = formData.get(`payment_${method.id}_name`);
    if (name === null) continue;
    await prisma.paymentMethod.update({
      where: { id: method.id },
      data: {
        name: String(name),
        description: String(formData.get(`payment_${method.id}_description`) ?? "") || null,
        instructions: String(formData.get(`payment_${method.id}_instructions`) ?? "") || null,
        fee: roundMoney(Number(formData.get(`payment_${method.id}_fee`) ?? 0)),
        isActive: formData.get(`payment_${method.id}_active`) === "on",
      },
    });
    updated++;
  }
  await logAudit({
    actorId: ctx.adminId,
    action: "payments.update",
    entity: "PaymentMethod",
    metadata: { updated },
  });
  revalidatePath("/admin/ajustes");
  revalidatePath("/checkout");
  return ok(`Métodos de pago guardados (${updated}).`);
}

export async function saveEmailTemplate(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await guard("emails.write");
  const id = String(formData.get("id") ?? "");
  if (!id) return fail("Plantilla no válida.");
  const subject = String(formData.get("subject") ?? "").trim();
  const html = String(formData.get("html") ?? "").trim();
  if (!subject || !html) return fail("El asunto y el HTML son obligatorios.");
  await prisma.emailTemplate.update({
    where: { id },
    data: {
      subject,
      html,
      text: String(formData.get("text") ?? "") || null,
      isActive: formData.get("isActive") === "on",
    },
  });
  await logAudit({
    actorId: ctx.adminId,
    action: "email.template",
    entity: "EmailTemplate",
    entityId: id,
  });
  revalidatePath("/admin/ajustes");
  return ok("Plantilla de email actualizada.");
}

export async function markEmailSent(formData: FormData) {
  const ctx = await guard("emails.write");
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.emailOutbox.update({
    where: { id },
    data: { status: "SENT", sentAt: new Date(), provider: "manual" },
  });
  await logAudit({ actorId: ctx.adminId, action: "email.sent", entity: "EmailOutbox", entityId: id });
  revalidatePath("/admin/ajustes");
}

/* -------------------------------------------------------------------------- */
/*                                   Discounts                                */
/* -------------------------------------------------------------------------- */

export async function saveDiscount(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await guard("payments.write");
  const id = String(formData.get("id") ?? "");
  const parsed = z
    .object({
      code: z.string().trim().min(2).max(40),
      type: z.enum(["PERCENT", "FIXED"]),
      value: z.coerce.number().min(0),
      minTotal: z.coerce.number().min(0).optional(),
      usageLimit: z.coerce.number().int().min(0).optional(),
    })
    .safeParse({
      code: formData.get("code"),
      type: formData.get("type") ?? "PERCENT",
      value: formData.get("value"),
      minTotal: formData.get("minTotal") || undefined,
      usageLimit: formData.get("usageLimit") || undefined,
    });
  if (!parsed.success) return fail(firstError(parsed.error));
  const data = parsed.data;
  const payload = {
    code: data.code.toUpperCase(),
    type: data.type,
    value: data.value,
    minTotal: data.minTotal && data.minTotal > 0 ? data.minTotal : null,
    usageLimit: data.usageLimit && data.usageLimit > 0 ? data.usageLimit : null,
    isActive: formData.get("isActive") === "on",
  };
  try {
    if (id) await prisma.discount.update({ where: { id }, data: payload });
    else await prisma.discount.create({ data: payload });
  } catch (error) {
    return fail(prismaMessage(error, "No se ha podido guardar el cupón."));
  }
  await logAudit({ actorId: ctx.adminId, action: id ? "discount.update" : "discount.create", entity: "Discount" });
  revalidatePath("/admin/ajustes");
  return ok(id ? "Cupón actualizado." : "Cupón creado.");
}

export async function deleteDiscount(formData: FormData) {
  await guard("payments.write");
  const id = String(formData.get("id") ?? "");
  if (id) await prisma.discount.delete({ where: { id } });
  revalidatePath("/admin/ajustes");
}

/* -------------------------------------------------------------------------- */
/*                              Users / security                              */
/* -------------------------------------------------------------------------- */

export async function createAdminUser(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await guard("users.write");
  const parsed = userSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    roleId: formData.get("roleId"),
  });
  if (!parsed.success) return fail(firstError(parsed.error));
  const data = parsed.data;
  try {
    const passwordHash = await bcrypt.hash(data.password, 12);
    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email.toLowerCase(),
        passwordHash,
        adminProfile: { create: { roleId: data.roleId, status: "ACTIVE" } },
      },
    });
    await logAudit({
      actorId: ctx.adminId,
      action: "user.create",
      entity: "AdminUser",
      entityId: user.id,
      metadata: { email: user.email },
    });
  } catch (error) {
    return fail(prismaMessage(error, "No se ha podido crear el usuario."));
  }
  revalidatePath("/admin/usuarios");
  return ok("Usuario administrador creado.");
}

export async function toggleAdminUser(formData: FormData) {
  const ctx = await guard("users.write");
  const id = String(formData.get("id") ?? "");
  const admin = await prisma.adminUser.findUnique({ where: { id } });
  if (!admin) return;
  if (admin.id === ctx.adminId) redirect("/admin/usuarios?error=propio");
  const nextStatus = admin.status === "ACTIVE" ? "DISABLED" : "ACTIVE";
  await prisma.adminUser.update({ where: { id }, data: { status: nextStatus } });
  await logAudit({
    actorId: ctx.adminId,
    action: "user.status",
    entity: "AdminUser",
    entityId: id,
    metadata: { status: nextStatus },
  });
  revalidatePath("/admin/usuarios");
}

export async function updateAdminRole(formData: FormData) {
  const ctx = await guard("users.write");
  const id = String(formData.get("id") ?? "");
  const roleId = String(formData.get("roleId") ?? "");
  if (!id || !roleId) return;
  if (id === ctx.adminId) redirect("/admin/usuarios?error=propio");
  await prisma.adminUser.update({ where: { id }, data: { roleId } });
  await logAudit({
    actorId: ctx.adminId,
    action: "user.role",
    entity: "AdminUser",
    entityId: id,
    metadata: { roleId },
  });
  revalidatePath("/admin/usuarios");
}

/* -------------------------------------------------------------------------- */
/*                             Contacts / customers                           */
/* -------------------------------------------------------------------------- */

export async function updateContactStatus(formData: FormData) {
  const ctx = await guard("contacts.read");
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !["NEW", "IN_PROGRESS", "CLOSED"].includes(status)) return;
  await prisma.contactMessage.update({ where: { id }, data: { status: status as never } });
  await logAudit({
    actorId: ctx.adminId,
    action: "contact.status",
    entity: "ContactMessage",
    entityId: id,
    metadata: { status },
  });
  revalidatePath("/admin/mensajes");
}

export async function toggleSubscriber(formData: FormData) {
  const ctx = await guard("customers.write");
  const id = String(formData.get("id") ?? "");
  const subscriber = await prisma.subscriber.findUnique({ where: { id } });
  if (!subscriber) return;
  const status = subscriber.status === "SUBSCRIBED" ? "UNSUBSCRIBED" : "SUBSCRIBED";
  await prisma.subscriber.update({ where: { id }, data: { status } });
  await logAudit({
    actorId: ctx.adminId,
    action: "subscriber.status",
    entity: "Subscriber",
    entityId: id,
    metadata: { status },
  });
  revalidatePath("/admin/suscriptores");
}

export async function deleteSubscriber(formData: FormData) {
  const ctx = await guard("customers.write");
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.subscriber.delete({ where: { id } });
  await logAudit({
    actorId: ctx.adminId,
    action: "subscriber.delete",
    entity: "Subscriber",
    entityId: id,
  });
  revalidatePath("/admin/suscriptores");
}

export async function saveCustomerNote(_prev: FormState, formData: FormData): Promise<FormState> {
  const ctx = await guard("customers.write");
  const id = String(formData.get("id") ?? "");
  const notes = String(formData.get("notes") ?? "").trim();
  if (!id) return fail("Cliente no válido.");
  await prisma.customer.update({ where: { id }, data: { notes: notes || null } });
  await logAudit({
    actorId: ctx.adminId,
    action: "customer.note",
    entity: "Customer",
    entityId: id,
  });
  revalidatePath("/admin/clientes");
  return ok("Nota del cliente guardada.");
}

/* -------------------------------------------------------------------------- */
/*                                    Media                                   */
/* -------------------------------------------------------------------------- */

export async function deleteMedia(formData: FormData) {
  const ctx = await guard("media.write");
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.media.delete({ where: { id } });
  await logAudit({ actorId: ctx.adminId, action: "media.delete", entity: "Media", entityId: id });
  revalidatePath("/admin/medios");
}
