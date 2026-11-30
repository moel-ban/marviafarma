import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/money";
import { NewsletterForm } from "@/components/newsletter-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guías de salud sexual masculina",
  description:
    "Información sobre disfunción eréctil, sildenafilo, tadalafilo, dapoxetina y bienestar sexual masculino, elaborada con enfoque divulgativo.",
  alternates: { canonical: "/consejos" },
};

type SearchParams = Promise<{ categoria?: string }>;

export default async function BlogPage({ searchParams }: { searchParams: SearchParams }) {
  const { categoria } = await searchParams;

  const [posts, categories] = await Promise.all([
    prisma.blogPost.findMany({
      where: {
        status: "PUBLISHED",
        ...(categoria ? { category: { slug: categoria } } : {}),
      },
      include: { category: true },
      orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
    }),
    prisma.blogCategory.findMany({ orderBy: { position: "asc" } }),
  ]);

  const [lead, ...rest] = posts;

  return (
    <div>
      <section className="border-b border-line bg-cream-100">
        <div className="container-shell py-10 lg:py-14">
          <nav aria-label="Migas de pan" className="text-xs font-semibold text-muted">
            <Link href="/" className="hover:text-navy-950">
              Inicio
            </Link>
            <span className="mx-2 text-line">/</span>
            <span className="text-navy-950">Consejos</span>
          </nav>
          <div className="mt-5 max-w-3xl">
            <p className="section-kicker">Consejos</p>
            <h1 className="display-heading mt-3 !text-[clamp(2.1rem,4.6vw,3.9rem)]">
              Guías de salud sexual masculina.
            </h1>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              Información sobre salud sexual masculina, disfunción eréctil, sildenafilo, tadalafilo y
              las principales diferencias entre las opciones disponibles. Contenido divulgativo
              revisado por nuestro equipo editorial.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/consejos"
              className={`pill border ${
                !categoria ? "border-green-500 bg-green-50 text-green-700" : "border-line bg-white text-navy-900"
              }`}
            >
              Todas las guías
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/consejos?categoria=${category.slug}`}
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
        </div>
      </section>

      <div className="container-shell py-10 lg:py-14">
        {lead ? (
          <Link
            href={`/consejos/${lead.slug}`}
            className="group grid overflow-hidden rounded-[1.8rem] border border-line bg-white shadow-sm transition hover:shadow-lg lg:grid-cols-[1.1fr_0.9fr]"
          >
            <div className="aspect-[16/10] overflow-hidden bg-navy-900 lg:aspect-auto">
              <Image
                src={lead.image ?? "/images/blog/disfuncion-erectil.svg"}
                alt={lead.title}
                width={1200}
                height={800}
                unoptimized
                className="size-full object-cover transition duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-col justify-center p-6 lg:p-10">
              <span className="badge-soft w-fit">{lead.category?.name}</span>
              <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-[-0.035em] text-navy-950 sm:text-3xl">
                {lead.title}
              </h2>
              <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted">{lead.excerpt}</p>
              <div className="mt-5 flex items-center gap-3 text-xs text-muted">
                <span>{lead.author}</span>
                <span className="size-1 rounded-full bg-line" aria-hidden />
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3.5" aria-hidden />
                  {lead.readingTime} min de lectura
                </span>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-green-700">
                Leer guía
                <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
              </span>
            </div>
          </Link>
        ) : (
          <div className="rounded-2xl border border-dashed border-line bg-white p-12 text-center text-sm text-muted">
            No hay guías publicadas en esta categoría.
          </div>
        )}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-[1.4rem] border border-line bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <Link href={`/consejos/${post.slug}`} className="aspect-[16/10] overflow-hidden bg-navy-900">
                <Image
                  src={post.image ?? "/images/blog/disfuncion-erectil.svg"}
                  alt={post.title}
                  width={800}
                  height={500}
                  unoptimized
                  className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-[0.65rem] font-bold uppercase tracking-wide text-green-700">
                  {post.category?.name}
                </span>
                <h2 className="mt-2 text-base font-bold leading-snug text-navy-950">
                  <Link href={`/consejos/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="mt-2 line-clamp-2 text-xs leading-6 text-muted">{post.excerpt}</p>
                <div className="mt-auto flex items-center justify-between pt-4 text-[0.68rem] text-muted">
                  <span>{post.publishedAt ? formatDate(post.publishedAt) : ""}</span>
                  <span>{post.readingTime} min</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-12 rounded-[2rem] bg-navy-950 px-6 py-10 text-white sm:px-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="section-kicker !text-green-500">Newsletter</p>
              <h2 className="mt-3 text-2xl font-bold tracking-[-0.03em] text-white">
                Recibe nuevas guías y consejos de bienestar.
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/60">
                Sin spam. Puedes darte de baja cuando quieras.
              </p>
            </div>
            <NewsletterForm source="blog" />
          </div>
        </section>
      </div>
    </div>
  );
}
