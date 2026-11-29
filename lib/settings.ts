import { cache } from "react";
import { prisma } from "@/lib/prisma";

export type SettingsMap = Record<string, unknown>;

export const defaultSettings: SettingsMap = {
  "site.name": "Saludonnet",
  "site.tagline": "Tu parafarmacia. Productos e información en un solo lugar.",
  "site.description":
    "Catálogo informativo de parafarmacia y salud sexual masculina. Consulta composición, presentaciones, fabricante y disponibilidad.",
  "site.email": "infosaludonnet@saludonnet24.es",
  "site.phone": "",
  "site.address": "España",
  "site.announcement": "Pago contra reembolso · Entrega en 24 h · Sin tarjeta bancaria",
  "site.announcementEnabled": true,
  "site.heroKicker": "Catálogo actualizado",
  "site.heroTitle": "Tu parafarmacia.",
  "site.heroAccent": "Productos e información en un solo lugar.",
  "site.heroText":
    "Cenforce, Vidalista, Kamagra y Dapoxetina: consulta principio activo, concentración, fabricante y precio. Pago contra reembolso, envío en 24 h.",
  "site.shippingMessage": "Envío gratuito en la Península",
  "site.legalName": "Saludonnet — Proyecto de demostración",
  "site.legalNif": "No disponible (demo)",
  "site.newsletterTitle": "Sé el primero en conocer nuestras ofertas y novedades.",
  "site.newsletterText":
    "Suscríbete para recibir alertas de precio y consejos de bienestar. Sin spam, puedes darte de baja cuando quieras.",
  "seo.title": "Saludonnet | Catálogo de productos",
  "seo.description":
    "Parafarmacia online en España. Consulta información sobre Viagra Genérico, Cialis Genérico, Kamagra y Dapoxetina: composición, concentraciones, presentaciones y disponibilidad.",
  "seo.robots": "index, follow",
  "seo.canonical": "http://localhost:3000",
  "email.provider": "outbox",
  "email.from": "Saludonnet <infosaludonnet@saludonnet24.es>",
  "shipping.freeThreshold": "0",
  "shipping.estimatedDelivery": "24-48 h laborables",
  "shipping.returnsDays": "14",
  "commerce.enabled": true,
  "commerce.allowRegulatedSale": false,
  "commerce.regulatedMessage":
    "Producto sujeto a prescripción. La ficha se ofrece únicamente con finalidad informativa; no se habilita la venta online.",
  "homepage.featuredTitle": "Productos destacados de nuestro catálogo.",
  "homepage.featuredText":
    "Consulta las referencias principales de Cenforce, Vidalista y Kamagra con su composición, presentación y disponibilidad.",
  "footer.legal":
    "La información publicada en este sitio tiene carácter informativo y no sustituye el consejo de un médico, farmacéutico u otro profesional sanitario. La disponibilidad, dispensación y utilización de cada producto están sujetas a la normativa aplicable.",
};

export const getSettings = cache(async (): Promise<SettingsMap> => {
  try {
    const rows = await prisma.siteSetting.findMany();
    const map: SettingsMap = { ...defaultSettings };
    for (const row of rows) map[row.key] = row.value;
    return map;
  } catch {
    return { ...defaultSettings };
  }
});

export const setting = (settings: SettingsMap, key: string): string => {
  const value = settings[key];
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value;
  return String(value);
};

export const settingBool = (settings: SettingsMap, key: string): boolean => {
  const value = settings[key];
  if (typeof value === "boolean") return value;
  if (typeof value === "string") return value === "true";
  return Boolean(value);
};
