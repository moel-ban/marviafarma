import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products, posts] = await Promise.all([
    prisma.category.findMany({ where: { isActive: true, showInCatalog: true }, select: { slug: true, updatedAt: true } }),
    prisma.product.findMany({ where: { status: "ACTIVE", visibility: "PUBLIC" }, select: { slug: true, updatedAt: true, category: { select: { slug: true } } } }),
    prisma.blogPost.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } }),
  ]);
  const staticRoutes = ["/", "/parafarmacia", "/consejos", "/ayuda", "/contacto", "/quienes-somos", "/envios", "/devoluciones", "/aviso-legal", "/privacidad", "/cookies", "/terminos", "/accesibilidad", "/informacion-responsable"];
  return [
    ...staticRoutes.map((path) => ({ url: `${base}${path}`, changeFrequency: "weekly" as const })),
    ...categories.map((c) => ({ url: `${base}/parafarmacia/${c.slug}`, lastModified: c.updatedAt, changeFrequency: "weekly" as const })),
    ...products.map((p) => ({ url: `${base}/parafarmacia/${p.category.slug}/${p.slug}`, lastModified: p.updatedAt, changeFrequency: "weekly" as const })),
    ...posts.map((p) => ({ url: `${base}/consejos/${p.slug}`, lastModified: p.updatedAt, changeFrequency: "monthly" as const })),
  ];
}
