import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ProductCard, type ProductCardData } from "@/components/product-card";
import { CatalogFilters } from "@/components/catalog-filters";
import { toNumber } from "@/lib/money";
import { absoluteUrl, PRIMARY_DOMAIN } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/parafarmacia" },
  title: "Catálogo de parafarmacia",
  description:
    "Consulta el catálogo completo de Saludonnet: composición, concentraciones, formatos, fabricante y disponibilidad.",
};

type SearchParams = Promise<{
  q?: string;
  categoria?: string;
  precio?: string;
  orden?: string;
  disponible?: string;
}>;

function sortProducts(products: ProductCardData[], order?: string) {
  const minPrice = (product: ProductCardData) =>
    Math.min(...product.variants.filter((variant) => variant.active).map((variant) => toNumber(variant.price)), Infinity);

  if (order === "precio-asc") return [...products].sort((a, b) => minPrice(a) - minPrice(b));
  if (order === "precio-desc") return [...products].sort((a, b) => minPrice(b) - minPrice(a));
  if (order === "nombre") return [...products].sort((a, b) => a.name.localeCompare(b.name, "es"));
  return products;
}

export default async function CatalogPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const categoria = params.categoria?.trim() ?? "";
  const precio = Number(params.precio || 0);
  const disponible = params.disponible === "1";

  const [categories, products] = await Promise.all([
    prisma.category.findMany({
      where: { isActive: true, showInCatalog: true },
      orderBy: { position: "asc" },
    }),
    prisma.product.findMany({
      where: {
        status: "ACTIVE",
        visibility: "PUBLIC",
        ...(categoria ? { category: { slug: categoria } } : {}),
        ...(q
          ? {
              OR: [
                { name: { contains: q, mode: "insensitive" } },
                { ingredients: { contains: q, mode: "insensitive" } },
                { shortDescription: { contains: q, mode: "insensitive" } },
                { manufacturer: { contains: q, mode: "insensitive" } },
              ],
            }
          : {}),
        ...(precio
          ? { variants: { some: { active: true, price: { lte: precio } } } }
          : {}),
        ...(disponible ? { variants: { some: { active: true, stock: { gt: 0 } } } } : {}),
      },
      include: {
        images: { orderBy: { position: "asc" } },
        category: true,
        variants: { where: { active: true } },
      },
      orderBy: [{ featured: "desc" }, { name: "asc" }],
    }),
  ]);

  const sorted = sortProducts(products, params.orden);
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: PRIMARY_DOMAIN },
      { "@type": "ListItem", position: 2, name: "Parafarmacia", item: absoluteUrl("/parafarmacia") },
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
        <span className="text-navy-950">Parafarmacia</span>
      </nav>

      <div className="mt-5 max-w-3xl">
        <p className="section-kicker">Catálogo completo</p>
        <h1 className="display-heading mt-3 !text-[clamp(2rem,4.4vw,3.6rem)]">
          Productos de parafarmacia.
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
          Consulta composición, concentración, fabricante, formato y disponibilidad de cada
          referencia. Los productos sujetos a prescripción se muestran únicamente con finalidad
          informativa.
        </p>
      </div>

      <div className="mt-7 flex flex-wrap gap-2">
        <Link
          href="/parafarmacia"
          className={`pill border ${!categoria ? "border-green-500 bg-green-50 text-green-700" : "border-line bg-white text-navy-900"}`}
        >
          Todas
        </Link>
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/parafarmacia?categoria=${category.slug}`}
            className={`pill border ${
              categoria === category.slug
                ? "border-green-500 bg-green-50 text-green-700"
                : "border-line bg-white text-navy-900"
            }`}
          >
            {category.name}
          </Link>
        ))}
      </div>

      <div className="mt-6">
        <CatalogFilters
          basePath="/parafarmacia"
          categories={categories.map((category) => ({ name: category.name, slug: category.slug }))}
          initial={{
            q,
            categoria,
            precio: params.precio,
            orden: params.orden,
            disponible: params.disponible,
          }}
        />
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm font-semibold text-muted">
          <span className="font-extrabold text-navy-950">{sorted.length}</span>{" "}
          {sorted.length === 1 ? "producto" : "productos"}
        </p>
        {q || categoria || precio || disponible ? (
          <Link href="/parafarmacia" className="text-xs font-bold text-green-700 underline underline-offset-2">
            Limpiar filtros
          </Link>
        ) : null}
      </div>

      {sorted.length > 0 ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sorted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-[1.6rem] border border-dashed border-line bg-white px-6 py-16 text-center">
          <p className="text-lg font-bold text-navy-950">No hay productos con estos filtros</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
            Prueba a ampliar el precio máximo, cambiar de categoría o buscar otro principio activo.
          </p>
          <Link href="/parafarmacia" className="button-secondary mt-6">
            Ver todo el catálogo
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      )}
    </div>
  );
}
