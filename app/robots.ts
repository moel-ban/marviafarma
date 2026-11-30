import type { MetadataRoute } from "next";
import { PRIMARY_DOMAIN } from "@/lib/seo";
const base = PRIMARY_DOMAIN;
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/checkout", "/carrito", "/pedido"] }, sitemap: `${base}/sitemap.xml` };
}
