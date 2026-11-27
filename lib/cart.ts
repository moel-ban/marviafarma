import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { toNumber } from "@/lib/money";

export const cartInclude = {
  items: {
    include: {
      variant: {
        include: {
          product: {
            include: {
              images: { orderBy: { position: "asc" } },
              category: true,
            },
          },
        },
      },
    },
    orderBy: { createdAt: "asc" },
  },
} satisfies Prisma.CartInclude;

export type CartWithItems = Prisma.CartGetPayload<{ include: typeof cartInclude }>;

export type CartLine = {
  id: string;
  quantity: number;
  variantId: string;
  productId: string;
  productName: string;
  productSlug: string;
  categorySlug: string;
  variantName: string;
  sku: string;
  unitPrice: number;
  lineTotal: number;
  stock: number;
  image: string;
  saleEnabled: boolean;
  prescriptionRequired: boolean;
};

export type CartSummary = {
  id: string | null;
  count: number;
  subtotal: number;
  lines: CartLine[];
};

export function summarizeCart(cart: CartWithItems | null): CartSummary {
  if (!cart) return { id: null, count: 0, subtotal: 0, lines: [] };
  const lines = cart.items.map((item) => {
    const unitPrice = toNumber(item.variant.price);
    return {
      id: item.id,
      quantity: item.quantity,
      variantId: item.variantId,
      productId: item.variant.product.id,
      productName: item.variant.product.name,
      productSlug: item.variant.product.slug,
      categorySlug: item.variant.product.category.slug,
      variantName: item.variant.name,
      sku: item.variant.sku,
      unitPrice,
      lineTotal: Math.round(unitPrice * item.quantity * 100) / 100,
      stock: item.variant.stock,
      image: item.variant.product.images[0]?.url ?? "/images/products/cenforce-100-mg.svg",
      saleEnabled: item.variant.product.saleEnabled,
      prescriptionRequired: item.variant.product.prescriptionRequired,
    };
  });
  return {
    id: cart.id,
    count: lines.reduce((total, line) => total + line.quantity, 0),
    subtotal: Math.round(lines.reduce((total, line) => total + line.lineTotal, 0) * 100) / 100,
    lines,
  };
}

export async function getCartToken() {
  const { cookies } = await import("next/headers");
  return (await cookies()).get("meravia_cart")?.value ?? null;
}

export async function getCart(): Promise<CartWithItems | null> {
  const token = await getCartToken();
  if (!token) return null;
  const cart = await prisma.cart.findUnique({ where: { token }, include: cartInclude });
  if (!cart) return null;
  return cart;
}

export async function getCartSummary() {
  return summarizeCart(await getCart());
}
