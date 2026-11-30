import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Banknote, RotateCcw, Truck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ProductCard, type ProductCardData } from "@/components/product-card";
import { CatalogFilters } from "@/components/catalog-filters";
import { toNumber } from "@/lib/money";
import { absoluteUrl, PRIMARY_DOMAIN } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Params = Promise<{ category: string }>;
type SearchParams = Promise<{
  q?: string;
  precio?: string;
  orden?: string;
  disponible?: string;
}>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category } = await params;
  const found = await prisma.category.findUnique({ where: { slug: category } });
  if (!found) return { title: "Categoría no encontrada" };
  return {
    title: found.seoTitle ?? found.name,
    description: found.seoDescription ?? found.description ?? undefined,
    alternates: { canonical: `/parafarmacia/${found.slug}` },
  };
}

function sortProducts(products: ProductCardData[], order?: string) {
  const minPrice = (product: ProductCardData) =>
    Math.min(
      ...product.variants.filter((variant) => variant.active).map((variant) => toNumber(variant.price)),
      Infinity,
    );
  if (order === "precio-asc") return [...products].sort((a, b) => minPrice(a) - minPrice(b));
  if (order === "precio-desc") return [...products].sort((a, b) => minPrice(b) - minPrice(a));
  if (order === "nombre") return [...products].sort((a, b) => a.name.localeCompare(b.name, "es"));
  return products;
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { category: categorySlug } = await params;
  const query = await searchParams;

  const category = await prisma.category.findUnique({ where: { slug: categorySlug } });
  if (!category || !category.isActive) notFound();

  const q = query.q?.trim() ?? "";
  const precio = Number(query.precio || 0);
  const disponible = query.disponible === "1";

  const [products, otherCategories, posts] = await Promise.all([
    prisma.product.findMany({
      where: {
        status: "ACTIVE",
        visibility: "PUBLIC",
        categoryId: category.id,
        ...(q
          ? {
              OR: [
                { name: { contains: q, mode: "insensitive" } },
                { ingredients: { contains: q, mode: "insensitive" } },
                { shortDescription: { contains: q, mode: "insensitive" } },
              ],
            }
          : {}),
        ...(precio ? { variants: { some: { active: true, price: { lte: precio } } } } : {}),
        ...(disponible ? { variants: { some: { active: true, stock: { gt: 0 } } } } : {}),
      },
      include: {
        images: { orderBy: { position: "asc" } },
        category: true,
        variants: { where: { active: true } },
      },
      orderBy: [{ featured: "desc" }, { name: "asc" }],
    }),
    prisma.category.findMany({
      where: { isActive: true, showInCatalog: true, slug: { not: categorySlug } },
      orderBy: { position: "asc" },
    }),
    prisma.blogPost.findMany({
      where: { status: "PUBLISHED" },
      include: { category: true },
      orderBy: { publishedAt: "desc" },
      take: 3,
    }),
  ]);

  const sorted = sortProducts(products, query.orden);
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: PRIMARY_DOMAIN },
      { "@type": "ListItem", position: 2, name: "Parafarmacia", item: absoluteUrl("/parafarmacia") },
      { "@type": "ListItem", position: 3, name: category.name, item: absoluteUrl(`/parafarmacia/${category.slug}`) },
    ],
  };

  return (
    <div className="container-shell py-10 lg:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <nav aria-label="Migas de pan" className="text-xs font-semibold text-muted">
        <Link href="/" className="hover:text-navy-950">
          Inicio
        </Link>
        <span className="mx-2 text-line">/</span>
        <Link href="/parafarmacia" className="hover:text-navy-950">
          Parafarmacia
        </Link>
        <span className="mx-2 text-line">/</span>
        <span className="text-navy-950">{category.name}</span>
      </nav>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
        <div>
          <p className="section-kicker">{category.name}</p>
          <h1 className="display-heading mt-3 !text-[clamp(2rem,4.4vw,3.6rem)]">
            {category.name}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            {category.longDescription ?? category.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-[0.7rem] font-bold">
            <span className="pill bg-white text-navy-900 shadow-sm">{products.length} productos</span>
            <span className="pill bg-white text-navy-900 shadow-sm">
              <Banknote className="size-3.5 text-green-700" aria-hidden />
              Pago contra reembolso
            </span>
            <span className="pill bg-white text-navy-900 shadow-sm">
              <Truck className="size-3.5 text-green-700" aria-hidden />
              Entrega 24 h
            </span>
            <span className="pill bg-white text-navy-900 shadow-sm">
              <RotateCcw className="size-3.5 text-green-700" aria-hidden />
              Devolución 14 días
            </span>
          </div>
        </div>
        <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[1.6rem] border border-line bg-white lg:block">
          <Image
            src={category.image ?? "/images/products/cenforce-100-mg.svg"}
                alt={category.name}
            width={800}
            height={600}
            unoptimized
            className="size-full object-cover"
          />
        </div>
      </div>

      <div className="mt-8">
        <CatalogFilters
          basePath={`/parafarmacia/${category.slug}`}
          categories={[]}
          showCategory={false}
          initial={{
            q,
            precio: query.precio,
            orden: query.orden,
            disponible: query.disponible,
          }}
        />
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm font-semibold text-muted">
          <span className="font-extrabold text-navy-950">{sorted.length}</span>{" "}
          {sorted.length === 1 ? "producto" : "productos"}
        </p>
        {q || precio || disponible ? (
          <Link
            href={`/parafarmacia/${category.slug}`}
            className="text-xs font-bold text-green-700 underline underline-offset-2"
          >
            Limpiar filtros
          </Link>
        ) : null}
      </div>

      {sorted.length > 0 ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-[1.6rem] border border-dashed border-line bg-white px-6 py-16 text-center">
          <p className="text-lg font-bold text-navy-950">No hay productos con estos filtros</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
            Prueba a ampliar el precio máximo o desmarcar «Solo disponibles».
          </p>
          <Link href={`/parafarmacia/${category.slug}`} className="button-secondary mt-6">
            Ver todos los productos
          </Link>
        </div>
      )}

      <section className="mt-14 grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-navy-950">Otras categorías</h2>
          <div className="mt-4 grid gap-2">
            {otherCategories.map((item) => (
              <Link
                key={item.id}
                href={`/parafarmacia/${item.slug}`}
                className="flex items-center justify-between rounded-2xl border border-line bg-white px-4 py-3.5 text-sm font-bold text-navy-950 transition hover:border-green-500/50"
              >
                {item.name}
                <ArrowRight className="size-4 text-green-700" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-tight text-navy-950">Guías relacionadas</h2>
          <div className="mt-4 grid gap-2">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/consejos/${post.slug}`}
                className="group flex items-center gap-3 rounded-2xl border border-line bg-white p-3 transition hover:border-green-500/50"
              >
                <Image
                  src={post.image ?? "/images/blog/disfuncion-erectil.svg"}
                  alt={post.title}
                  width={80}
                  height={64}
                  unoptimized
                  className="size-16 shrink-0 rounded-xl object-cover"
                />
                <span className="min-w-0">
                  <span className="block text-[0.65rem] font-bold uppercase tracking-wide text-green-700">
                    {post.category?.name}
                  </span>
                  <span className="mt-0.5 block line-clamp-2 text-sm font-bold leading-snug text-navy-950">
                    {post.title}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
