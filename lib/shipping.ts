import { prisma } from "@/lib/prisma";
import { toNumber } from "@/lib/money";

export type ShippingQuote = {
  zoneId: string | null;
  zoneName: string;
  methodId: string | null;
  methodName: string;
  price: number;
  estimatedDelivery: string;
  freeThreshold: number | null;
  isFree: boolean;
};

const BALEARES = ["baleares", "illes balears", "islas baleares"];
const CANARIAS = [
  "las palmas",
  "santa cruz de tenerife",
  "canarias",
  "ceuta",
  "melilla",
];

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

export function zoneKeyFor(country: string, province: string, postalCode: string) {
  if (country !== "ES") return "international";
  const region = normalize(province);
  const cp = postalCode.trim();
  if (BALEARES.some((item) => region.includes(item))) return "baleares";
  if (CANARIAS.some((item) => region.includes(item))) return "canarias";
  if (cp.startsWith("07") || cp.startsWith("35") || cp.startsWith("38")) return "canarias";
  return "peninsula";
}

export async function resolveShipping(input: {
  country: string;
  province: string;
  postalCode: string;
  subtotal: number;
}): Promise<ShippingQuote> {
  const zoneKey = zoneKeyFor(input.country, input.province, input.postalCode);
  const zones = await prisma.shippingZone.findMany({
    where: { isActive: true },
    include: { methods: { where: { isActive: true }, orderBy: { position: "asc" } } },
  });

  const preferredIds = [`zone-${zoneKey}`];
  const zone =
    zones.find((item) => preferredIds.includes(item.id)) ??
    zones.find((item) =>
      (item.countries as string[] | null)?.includes(input.country) &&
      (item.regions as string[] | null)?.some((region) => normalize(region) === normalize(input.province)),
    ) ??
    zones.find((item) => (item.countries as string[] | null)?.includes("ES")) ??
    zones[0];

  const method = zone?.methods[0];
  if (!zone || !method) {
    return {
      zoneId: null,
      zoneName: "Sin zona configurada",
      methodId: null,
      methodName: "Envío a convenir",
      price: 0,
      estimatedDelivery: "A confirmar",
      freeThreshold: null,
      isFree: true,
    };
  }

  const threshold = method.freeThreshold === null ? null : toNumber(method.freeThreshold);
  const isFree = threshold !== null && threshold > 0 && input.subtotal >= threshold;
  const basePrice = toNumber(method.price);

  return {
    zoneId: zone.id,
    zoneName: zone.name,
    methodId: method.id,
    methodName: method.name,
    price: isFree ? 0 : basePrice,
    estimatedDelivery: method.estimatedDelivery ?? "24-48 h laborables",
    freeThreshold: threshold,
    isFree: isFree || basePrice === 0,
  };
}

export async function getShippingMethodsForAdmin() {
  return prisma.shippingZone.findMany({
    include: { methods: { orderBy: { position: "asc" }, include: { rates: true } } },
    orderBy: { name: "asc" },
  });
}
