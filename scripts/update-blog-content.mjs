import { PrismaClient } from "@prisma/client";
import { buildExpandedBlogContent } from "./blog-content.mjs";

const prisma = new PrismaClient();
const productLinks = {
  "cenforce-100-150-200": ["/parafarmacia/viagra-generico/cenforce-100-mg", "Cenforce 100 mg", "/images/products/cenforce-100-mg.webp"],
  "cialis-vs-viagra": ["/parafarmacia/cialis-generico/vidalista-20-mg", "Vidalista 20 mg", "/images/products/vidalista-20-mg.webp"],
  "como-mejorar-la-ereccion": ["/parafarmacia/bienestar/omega-3", "Omega 3 1000 mg", "/images/products/omega-3.svg"],
  "disfuncion-erectil": ["/parafarmacia/viagra-generico/cenforce-100-mg", "Cenforce 100 mg", "/images/products/cenforce-100-mg.webp"],
  "eyaculacion-precoz": ["/parafarmacia/kamagra/super-kamagra", "Super Kamagra", "/images/products/super-kamagra.webp"],
  "kamagra-guia": ["/parafarmacia/kamagra/kamagra-oral-jelly", "Kamagra Oral Jelly", "/images/products/kamagra-oral-jelly.webp"],
  "mejor-viagra-generico": ["/parafarmacia/viagra-generico/cenforce-100-mg", "Cenforce 100 mg", "/images/products/cenforce-100-mg.webp"],
  "no-puedo-mantener-la-ereccion": ["/parafarmacia/viagra-generico/cenforce-100-mg", "Cenforce 100 mg", "/images/products/cenforce-100-mg.webp"],
  "pastillas-para-la-ereccion": ["/parafarmacia/viagra-generico/cenforce-100-mg", "Cenforce 100 mg", "/images/products/cenforce-100-mg.webp"],
  "problemas-de-ereccion-a-los-50": ["/parafarmacia/viagra-generico/cenforce-100-mg", "Cenforce 100 mg", "/images/products/cenforce-100-mg.webp"],
  "que-es-dapoxetina": ["/parafarmacia/kamagra/super-kamagra", "Super Kamagra", "/images/products/super-kamagra.webp"],
  "que-es-sildenafilo": ["/parafarmacia/viagra-generico/cenforce-100-mg", "Cenforce 100 mg", "/images/products/cenforce-100-mg.webp"],
  "que-es-viagra": ["/parafarmacia/viagra-generico/cenforce-100-mg", "Cenforce 100 mg", "/images/products/cenforce-100-mg.webp"],
  "salud-sexual-masculina": ["/parafarmacia/viagra-generico/cenforce-100-mg", "Cenforce 100 mg", "/images/products/cenforce-100-mg.webp"],
  "sildenafilo-efectos-secundarios": ["/parafarmacia/viagra-generico/cenforce-100-mg", "Cenforce 100 mg", "/images/products/cenforce-100-mg.webp"],
  "sildenafilo-vs-tadalafilo": ["/parafarmacia/cialis-generico/vidalista-20-mg", "Vidalista 20 mg", "/images/products/vidalista-20-mg.webp"],
  "tadalafilo": ["/parafarmacia/cialis-generico/vidalista-20-mg", "Vidalista 20 mg", "/images/products/vidalista-20-mg.webp"],
  "testosterona-baja-en-hombres": ["/parafarmacia/bienestar/omega-3", "Omega 3 1000 mg", "/images/products/omega-3.svg"],
  "vidalista-20-40-60-80": ["/parafarmacia/cialis-generico/vidalista-20-mg", "Vidalista 20 mg", "/images/products/vidalista-20-mg.webp"],
};

const posts = await prisma.blogPost.findMany({ where: { status: "PUBLISHED" }, select: { id: true, slug: true, title: true, excerpt: true, content: true, image: true } });
for (const post of posts) {
  const [productPath, productLabel, productImage] = productLinks[post.slug] ?? productLinks["salud-sexual-masculina"];
  const content = buildExpandedBlogContent({ post, productPath, productLabel, productImage });
  await prisma.blogPost.update({ where: { id: post.id }, data: { content } });
}
console.log(`Updated ${posts.length} published articles.`);
await prisma.$disconnect();
