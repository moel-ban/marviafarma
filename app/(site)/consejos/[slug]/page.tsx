import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import sanitizeHtml from "sanitize-html";
import { ArrowLeft, ArrowRight, Clock, ShieldAlert } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/money";
import { NewsletterForm } from "@/components/newsletter-form";
import { absoluteUrl, PRIMARY_DOMAIN } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findFirst({ where: { slug, status: "PUBLISHED" } });
  if (!post) return { title: "Guía no encontrada" };
  const canonical = absoluteUrl(`/consejos/${post.slug}`);
  const title = (post.seoTitle ?? post.title).replace(/\s*\|\s*Saludonnet\s*$/i, "");
  return {
    title,
    description: post.seoDescription ?? post.excerpt ?? undefined,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt ?? undefined,
      images: post.image ? [{ url: absoluteUrl(post.image), alt: post.title }] : undefined,
      url: canonical,
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.seoDescription ?? post.excerpt ?? undefined,
      images: post.image ? [{ url: absoluteUrl(post.image), alt: post.title }] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!post || post.status !== "PUBLISHED") notFound();

  const related = await prisma.blogPost.findMany({
    where: { status: "PUBLISHED", id: { not: post.id } },
    include: { category: true },
    orderBy: { publishedAt: "desc" },
    take: 3,
  });

  const safeContent = sanitizeHtml(post.content, {
    allowedTags: [
      "h2", "h3", "h4", "p", "ul", "ol", "li", "strong", "em", "a", "br",
      "div", "span", "blockquote", "figure", "figcaption", "img",
    ],
    allowedAttributes: {
      a: ["href", "rel", "target"],
      div: ["class"],
      span: ["class"],
      img: ["src", "alt", "loading", "width", "height"],
    },
    allowedSchemes: ["http", "https", "mailto"],
  });

  const wordCount = post.content.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  const canonical = absoluteUrl(`/consejos/${post.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonical}#article`,
    headline: post.title,
    description: post.excerpt,
    image: post.image ? [absoluteUrl(post.image)] : undefined,
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    wordCount,
    inLanguage: "es-ES",
    articleSection: post.category?.name,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    author: { "@type": "Organization", name: post.author, url: PRIMARY_DOMAIN },
    publisher: {
      "@type": "Organization",
      name: "Saludonnet",
      url: PRIMARY_DOMAIN,
      logo: { "@type": "ImageObject", url: absoluteUrl("/images/saludonnet-logo.png") },
    },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: PRIMARY_DOMAIN },
      { "@type": "ListItem", position: 2, name: "Consejos", item: absoluteUrl("/consejos") },
      { "@type": "ListItem", position: 3, name: post.title, item: canonical },
    ],
  };

  return (
    <article className="container-shell py-8 lg:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbLd]) }} />

      <nav aria-label="Migas de pan" className="text-xs font-semibold text-muted">
        <Link href="/" className="hover:text-navy-950">
          Inicio
        </Link>
        <span className="mx-2 text-line">/</span>
        <Link href="/consejos" className="hover:text-navy-950">
          Consejos
        </Link>
        <span className="mx-2 text-line">/</span>
        <span className="line-clamp-1 text-navy-950">{post.title}</span>
      </nav>

      <div className="mx-auto mt-6 max-w-3xl">
        <span className="badge-soft">{post.category?.name ?? "Salud"}</span>
        <h1 className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-[-0.045em] text-navy-950 sm:text-4xl lg:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted">{post.excerpt}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-muted">
          <span className="font-semibold text-navy-900">Autoría: {post.author}</span>
          <span className="size-1 rounded-full bg-line" aria-hidden />
          {post.publishedAt ? <span>{formatDate(post.publishedAt)}</span> : null}
          <span className="size-1 rounded-full bg-line" aria-hidden />
          <span>Actualizado: {formatDate(post.updatedAt)}</span>
          <span className="size-1 rounded-full bg-line" aria-hidden />
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" aria-hidden />
            {post.readingTime} min de lectura
          </span>
        </div>
      </div>

      <div className="mx-auto mt-7 max-w-4xl overflow-hidden rounded-[1.8rem] border border-line bg-navy-900">
        <Image
          src={post.image ?? "/images/blog/disfuncion-erectil.svg"}
          alt={post.title}
          width={1400}
          height={800}
          unoptimized
          priority
          className="aspect-[16/9] w-full object-cover"
        />
      </div>

      <div className="mx-auto mt-8 max-w-3xl">
        <div className="prose-content" dangerouslySetInnerHTML={{ __html: safeContent }} />

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <ShieldAlert className="mt-0.5 size-5 shrink-0 text-amber-700" aria-hidden />
          <div>
            <p className="text-sm font-bold text-amber-800">Aviso importante</p>
            <p className="mt-1 text-xs leading-6 text-amber-800/90">
              Esta información tiene carácter divulgativo y no sustituye el diagnóstico, consejo o
              tratamiento de un profesional sanitario. No inicies, cambies ni suspendas un tratamiento
              sin supervisión.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
          <Link href="/consejos" className="inline-flex items-center gap-1.5 text-xs font-bold text-muted hover:text-navy-950">
            <ArrowLeft className="size-3.5" aria-hidden />
            Todas las guías
          </Link>
          <Link href="/parafarmacia" className="inline-flex items-center gap-1.5 text-xs font-bold text-green-700">
            Ver catálogo
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>

      <section className="mx-auto mt-12 max-w-5xl">
        <h2 className="text-xl font-bold tracking-tight text-navy-950">Sigue leyendo</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.id}
              href={`/consejos/${item.slug}`}
              className="group overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="aspect-[16/10] overflow-hidden bg-navy-900">
                <Image
                  src={item.image ?? "/images/blog/disfuncion-erectil.svg"}
                  alt={item.title}
                  width={600}
                  height={375}
                  unoptimized
                  className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4">
                <span className="text-[0.6rem] font-bold uppercase tracking-wide text-green-700">
                  {item.category?.name}
                </span>
                <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-navy-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.65rem] text-muted">{item.readingTime} min de lectura</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-5xl rounded-[2rem] bg-navy-950 px-6 py-9 text-white sm:px-9">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white">Recibe nuevas guías</h2>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Consejos de bienestar y novedades del catálogo, sin spam.
            </p>
          </div>
          <NewsletterForm source="article" />
        </div>
      </section>
    </article>
  );
}
