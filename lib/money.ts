import type { Prisma } from "@prisma/client";

export const formatEUR = (value: number | string | Prisma.Decimal) =>
  new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(Number(value));

export const toNumber = (value: number | string | Prisma.Decimal | null | undefined) =>
  value === null || value === undefined ? 0 : Number(value);

export const roundMoney = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;

export const formatDate = (value: Date | string) =>
  new Intl.DateTimeFormat("es-ES", { day: "2-digit", month: "long", year: "numeric" }).format(
    new Date(value),
  );

export const formatDateTime = (value: Date | string) =>
  new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));

export const orderStatusLabel: Record<string, string> = {
  NEW: "Nuevo",
  PENDING: "Pendiente",
  CONFIRMED: "Confirmado",
  PROCESSING: "En preparación",
  SHIPPED: "Enviado",
  DELIVERED: "Entregado",
  CANCELLED: "Cancelado",
  REFUNDED: "Reembolsado",
};

export const paymentStatusLabel: Record<string, string> = {
  PENDING: "Pendiente",
  AUTHORIZED: "Autorizado",
  PAID: "Pagado",
  FAILED: "Fallido",
  REFUNDED: "Reembolsado",
  CANCELLED: "Cancelado",
};

export const shippingStatusLabel: Record<string, string> = {
  PENDING: "Pendiente",
  PREPARING: "Preparando",
  SHIPPED: "Enviado",
  DELIVERED: "Entregado",
  RETURNED: "Devuelto",
};

export const statusTone: Record<string, string> = {
  NEW: "bg-blue-50 text-blue-700",
  PENDING: "bg-amber-50 text-amber-700",
  CONFIRMED: "bg-green-50 text-green-700",
  PROCESSING: "bg-indigo-50 text-indigo-700",
  SHIPPED: "bg-sky-50 text-sky-700",
  DELIVERED: "bg-emerald-50 text-emerald-700",
  CANCELLED: "bg-red-50 text-red-700",
  REFUNDED: "bg-purple-50 text-purple-700",
  PAID: "bg-emerald-50 text-emerald-700",
  ACTIVE: "bg-green-50 text-green-700",
  DRAFT: "bg-amber-50 text-amber-700",
  ARCHIVED: "bg-slate-100 text-slate-600",
};
