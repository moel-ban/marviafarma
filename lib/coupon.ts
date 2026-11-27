import { prisma } from "@/lib/prisma";
import { roundMoney, toNumber } from "@/lib/money";

export type CouponResult =
  | { ok: true; code: string; discount: number; label: string; type: "PERCENT" | "FIXED"; value: number }
  | { ok: false; message: string };

export async function validateCoupon(code: string, subtotal: number): Promise<CouponResult> {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return { ok: false, message: "Introduce un código" };

  const coupon = await prisma.discount.findUnique({ where: { code: normalized } });
  if (!coupon || !coupon.isActive) return { ok: false, message: "El código no es válido" };
  if (coupon.startsAt && coupon.startsAt > new Date()) {
    return { ok: false, message: "El código aún no está activo" };
  }
  if (coupon.expiresAt && coupon.expiresAt < new Date()) {
    return { ok: false, message: "El código ha caducado" };
  }
  if (coupon.usageLimit !== null && coupon.usedCount >= coupon.usageLimit) {
    return { ok: false, message: "El código ha alcanzado su límite de uso" };
  }
  if (coupon.minTotal !== null && subtotal < toNumber(coupon.minTotal)) {
    return {
      ok: false,
      message: `El código requiere un mínimo de ${toNumber(coupon.minTotal).toFixed(2)} €`,
    };
  }

  const raw =
    coupon.type === "PERCENT"
      ? roundMoney((subtotal * toNumber(coupon.value)) / 100)
      : roundMoney(toNumber(coupon.value));

  return {
    ok: true,
    code: normalized,
    discount: Math.min(raw, subtotal),
    label:
      coupon.type === "PERCENT"
        ? `${toNumber(coupon.value)}% de descuento`
        : `${toNumber(coupon.value).toFixed(2)} € de descuento`,
    type: coupon.type,
    value: toNumber(coupon.value),
  };
}
