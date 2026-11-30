import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/product-card";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Buscar productos",
  description: "Busca productos de parafarmacia por nombre, principio activo o fabricante.",
  robots: { index: false, follow: true },
};

type SearchParams = Promise<{ q?: string }>;

export default async function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  const { q = "" } = await searchParams;
  const query = q.trim();

  const [products, posts, categories] = await Promise.all([
    query
      ? prisma.product.findMany({
          where: {
            status: "ACTIVE",
            visibility: { in: ["PUBLIC", "SEARCH_ONLY"] },
            OR: [
              { name: { contains: query, mode: "insensitive" } },
              { ingredients: { contains: query, mode: "insensitive" } },
              { shortDescription: { contains: query, mode: "insensitive" } },
              { manufacturer: { contains: query, mode: "insensitive" } },
            ],
          },
          include: { images: { orderBy: { position: "asc" } }, category: true, variants: true },
          take: 24,
        })
      : Promise.resolve([]),
    query
      ? prisma.blogPost.findMany({
          where: {
            status: "PUBLISHED",
            OR: [
              { title: { contains: query, mode: "insensitive" } },
              { excerpt: { contains: query, mode: "insensitive" } },
            ],
          },
          include: { category: true },
          take: 4,
        })
      : Promise.resolve([]),
    prisma.category.findMany({
      where: { isActive: true, showInCatalog: true },
      orderBy: { position: "asc" },
      take: 4,
    }),
  ]);

  return (
    <div className="container-shell py-10 lg:py-14">
      <nav aria-label="Migas de pan" className="text-xs font-semibold text-muted">
        <Link href="/" className="hover:text-navy-950">
          Inicio
        </Link>
        <span className="mx-2 text-line">/</span>
        <span className="text-navy-950">Buscar</span>
      </nav>

      <div className="mt-5 max-w-2xl">
        <p className="section-kicker">Buscador</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.045em] text-navy-950 sm:text-4xl">
          {query ? `Resultados para «${query}»` : "¿Qué estás buscando?"}
        </h1>
        <form action="/search" className="relative mt-5">
          <label htmlFor="search-page-input" className="visually-hidden">
            Buscar productos
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <input
            id="search-page-input"
            name="q"
            type="search"
            defaultValue={query}
            autoFocus
            placeholder="Busca por nombre, principio activo o fabricante..."
            className="h-14 w-full rounded-full border border-line bg-white pl-11 pr-28 text-sm shadow-sm outline-none transition focus:border-green-500"
          />
          <button type="submit" className="absolute right-1.5 top-1/2 h-11 -translate-y-1/2 rounded-full bg-navy-950 px-5 text-xs font-bold text-white">
            Buscar
          </button>
        </form>
        <div className="mt-4 flex flex-wrap gap-2">
          {["sildenafilo", "tadalafilo", "kamagra", "dapoxetina"].map((term) => (
            <Link
              key={term}
              href={`/search?q=${encodeURIComponent(term)}`}
              className="pill border border-line bg-white text-navy-900 hover:border-green-500/50"
            >
              {term}
            </Link>
          ))}
        </div>
      </div>

      {query ? (
        <>
          <div className="mt-8 flex items-center justify-between">
            <p className="text-sm font-semibold text-muted">
              <span className="font-extrabold text-navy-950">{products.length}</span>{" "}
              {products.length === 1 ? "producto" : "productos"} y{" "}
              <span className="font-extrabold text-navy-950">{posts.length}</span>{" "}
              {posts.length === 1 ? "guía" : "guías"}
            </p>
            <Link href="/parafarmacia" className="text-xs font-bold text-green-700">
              Ver catálogo completo →
            </Link>
          </div>

          {products.length > 0 ? (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : null}

          {posts.length > 0 ? (
            <section className="mt-10">
              <h2 className="text-xl font-bold tracking-tight text-navy-950">Guías relacionadas</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {posts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/consejos/${post.slug}`}
                    className="group flex items-center gap-3 rounded-2xl border border-line bg-white p-3 transition hover:border-green-500/50"
                  >
                    <Image
                      src={post.image ?? "/images/blog/disfuncion-erectil.svg"}
                      alt={post.title}
                      width={96}
                      height={72}
                      unoptimized
                      className="size-20 shrink-0 rounded-xl object-cover"
                    />
                    <span className="min-w-0">
                      <span className="text-[0.65rem] font-bold uppercase tracking-wide text-green-700">
                        {post.category?.name}
                      </span>
                      <span className="mt-1 block line-clamp-2 text-sm font-bold leading-snug text-navy-950">
                        {post.title}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          {products.length === 0 && posts.length === 0 ? (
            <div className="mt-8 rounded-[1.6rem] border border-dashed border-line bg-white px-6 py-16 text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-canvas text-muted">
                <Search className="size-7" aria-hidden />
              </span>
              <h2 className="mt-4 text-xl font-bold text-navy-950">Sin resultados</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
                No hemos encontrado productos o guías para «{query}». Prueba con otro término o
                explora las categorías.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/parafarmacia/${category.slug}`}
                    className="pill border border-line bg-white text-navy-900"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </>
      ) : (
        <section className="mt-10">
          <h2 className="text-xl font-bold tracking-tight text-navy-950">Categorías del catálogo</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/parafarmacia/${category.slug}`}
                className="flex items-center justify-between rounded-2xl border border-line bg-white p-4 text-sm font-bold text-navy-950 transition hover:border-green-500/50"
              >
                {category.name}
                <ArrowRight className="size-4 text-green-700" aria-hidden />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
