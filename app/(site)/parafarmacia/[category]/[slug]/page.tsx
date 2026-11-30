import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import sanitizeHtml from "sanitize-html";
import { ArrowRight, ChevronRight, FileText, ShieldCheck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getSettings, setting, settingBool } from "@/lib/settings";
import { formatEUR, toNumber } from "@/lib/money";
import { ProductPurchase } from "@/components/product-purchase";
import { ProductCard } from "@/components/product-card";
import { FaqAccordion } from "@/components/faq-accordion";
import { absoluteUrl, PRIMARY_DOMAIN } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Params = Promise<{ category: string; slug: string }>;

async function getProduct(category: string, slug: string) {
  return prisma.product.findFirst({
    where: { slug, category: { slug: category } },
    include: {
      images: { orderBy: { position: "asc" } },
      category: true,
      secondaryCategory: true,
      variants: { where: { active: true }, orderBy: { position: "asc" } },
      attributes: { orderBy: { position: "asc" } },
      relatedFrom: {
        orderBy: { position: "asc" },
        include: {
          relatedProduct: {
            include: {
              images: { orderBy: { position: "asc" } },
              category: true,
              variants: { where: { active: true } },
            },
          },
        },
      },
    },
  });
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category, slug } = await params;
  const product = await prisma.product.findFirst({
    where: { slug, category: { slug: category } },
    include: { images: true },
  });
  if (!product) return { title: "Producto no encontrado" };
  const canonical = absoluteUrl(`/parafarmacia/${category}/${slug}`);
  return {
    title: product.seoTitle ?? product.name,
    description: product.seoDescription ?? product.shortDescription ?? undefined,
    alternates: { canonical },
    openGraph: {
      title: product.seoTitle ?? product.name,
      description: product.seoDescription ?? undefined,
      images: product.images[0]
        ? [{ url: absoluteUrl(product.images[0].url), alt: product.name }]
        : undefined,
      url: canonical,
    },
    twitter: {
      card: "summary_large_image",
      title: product.seoTitle ?? product.name,
      description: product.seoDescription ?? product.shortDescription ?? undefined,
      images: product.images[0]
        ? [{ url: absoluteUrl(product.images[0].url), alt: product.name }]
        : undefined,
    },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { category: categorySlug, slug } = await params;
  const [product, settings] = await Promise.all([getProduct(categorySlug, slug), getSettings()]);
  if (!product || product.status === "ARCHIVED" || product.visibility === "HIDDEN") notFound();

  const [siblings, posts] = await Promise.all([
    prisma.product.findMany({
      where: {
        categoryId: product.categoryId,
        id: { not: product.id },
        status: "ACTIVE",
        visibility: "PUBLIC",
      },
      include: { images: { orderBy: { position: "asc" } }, category: true, variants: true },
      orderBy: { name: "asc" },
    }),
    prisma.blogPost.findMany({
      where: { status: "PUBLISHED" },
      include: { category: true },
      orderBy: { publishedAt: "desc" },
      take: 3,
    }),
  ]);

  const related = product.relatedFrom.map((item) => item.relatedProduct);
  const variants = product.variants.map((variant) => ({
    id: variant.id,
    name: variant.name,
    sku: variant.sku,
    price: toNumber(variant.price),
    compareAtPrice: variant.compareAtPrice ? toNumber(variant.compareAtPrice) : null,
    stock: variant.stock,
    units: variant.units,
    isDefault: variant.isDefault,
  }));

  const minPrice = variants.length ? Math.min(...variants.map((variant) => variant.price)) : 0;
  const inStock = variants.some((variant) => variant.stock > 0);
  const regulatedSaleEnabled = settingBool(settings, "commerce.allowRegulatedSale");

  const faqItems = [
    {
      question: `¿Qué contiene ${product.name}?`,
      answer: `${product.name} contiene ${product.ingredients ?? product.concentration ?? "los principios activos indicados en la ficha"}. Fabricante: ${product.manufacturer ?? "no indicado"}. Formato: ${product.format ?? "no indicado"}.`,
    },
    {
      question: "¿Cómo se consulta la disponibilidad?",
      answer:
        "Cada presentación muestra su disponibilidad y el número de unidades. Si el producto es informativo, puedes solicitar información adicional a través del formulario de contacto.",
    },
    {
      question: "¿Puedo comprar este producto online?",
      answer: product.saleEnabled && (!product.prescriptionRequired || regulatedSaleEnabled)
        ? "Sí. Es un producto de parafarmacia de libre acceso incluido en el flujo de compra. Puedes añadirlo a la cesta y pagar contra reembolso al recibirlo."
        : setting(settings, "commerce.regulatedMessage"),
    },
    {
      question: "¿Cómo se envían los pedidos?",
      answer:
        "Los pedidos se preparan de forma discreta. El plazo orientativo es de 24-48 h laborables en la Península. El importe del envío se calcula según el destino y se muestra antes de confirmar el pedido.",
    },
  ];

  const safeLongDescription = sanitizeHtml(product.longDescription ?? "", {
    allowedTags: ["h2", "h3", "p", "ul", "ol", "li", "strong", "em", "a", "br", "div", "span"],
    allowedAttributes: { a: ["href", "rel", "target"], div: ["class"], span: ["class"] },
    allowedSchemes: ["http", "https", "mailto"],
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    sku: product.sku,
    brand: product.manufacturer ? { "@type": "Brand", name: product.manufacturer } : undefined,
    image: product.images.map((image) => absoluteUrl(image.url)),
    url: absoluteUrl(`/parafarmacia/${product.category.slug}/${product.slug}`),
    category: product.category.name,
    ...(product.saleEnabled && (!product.prescriptionRequired || regulatedSaleEnabled)
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "EUR",
            lowPrice: minPrice.toFixed(2),
            availability: inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            url: absoluteUrl(`/parafarmacia/${product.category.slug}/${product.slug}`),
            seller: { "@type": "Organization", name: "Saludonnet", url: PRIMARY_DOMAIN },
          },
        }
      : {}),
  };
  const productUrl = absoluteUrl(`/parafarmacia/${product.category.slug}/${product.slug}`);
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: PRIMARY_DOMAIN },
      { "@type": "ListItem", position: 2, name: "Parafarmacia", item: absoluteUrl("/parafarmacia") },
      { "@type": "ListItem", position: 3, name: product.category.name, item: absoluteUrl(`/parafarmacia/${product.category.slug}`) },
      { "@type": "ListItem", position: 4, name: product.name, item: productUrl },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div className="container-shell py-8 lg:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbLd, faqLd]) }} />

      <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-muted">
        <Link href="/" className="hover:text-navy-950">
          Inicio
        </Link>
        <ChevronRight className="size-3" aria-hidden />
        <Link href="/parafarmacia" className="hover:text-navy-950">
          Parafarmacia
        </Link>
        <ChevronRight className="size-3" aria-hidden />
        <Link href={`/parafarmacia/${product.category.slug}`} className="hover:text-navy-950">
          {product.category.name}
        </Link>
        <ChevronRight className="size-3" aria-hidden />
        <span className="text-navy-950">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-[1.8rem] border border-line bg-white">
            <Image
              src={product.images[0]?.url ?? "/images/products/cenforce-100-mg.svg"}
              alt={product.images[0]?.alt ?? product.name}
              width={900}
              height={900}
              unoptimized
              priority
              className="size-full object-cover"
            />
            <div className="absolute left-4 top-4 flex flex-col gap-2">
              <span className="pill bg-white/95 text-navy-900 shadow-sm">{product.category.name}</span>
              {product.badge ? (
                <span className="pill bg-coral-500 text-white shadow-sm">{product.badge}</span>
              ) : null}
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[0.68rem] font-semibold text-muted">
            <div className="rounded-xl border border-line bg-white px-2 py-2.5">
              <ShieldCheck className="mx-auto mb-1 size-4 text-green-700" aria-hidden />
              Información verificada
            </div>
            <div className="rounded-xl border border-line bg-white px-2 py-2.5">
              <FileText className="mx-auto mb-1 size-4 text-green-700" aria-hidden />
              Ficha completa
            </div>
            <div className="rounded-xl border border-line bg-white px-2 py-2.5">
              <ShieldCheck className="mx-auto mb-1 size-4 text-green-700" aria-hidden />
              Envío discreto
            </div>
          </div>
        </div>

        <div>
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-green-700">
            {product.category.name}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-navy-950 sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{product.shortDescription}</p>

          <dl className="mt-5 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
            {[
              ["Principio activo", product.ingredients ?? "—"],
              ["Formato", product.format ?? "—"],
              ["Fabricante", product.manufacturer ?? "—"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-line bg-white px-3 py-2.5">
                <dt className="text-[0.6rem] font-bold uppercase tracking-widest text-muted">{label}</dt>
                <dd className="mt-1 text-xs font-bold text-navy-950">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5">
            <ProductPurchase
              productName={product.name}
              productSlug={product.slug}
              variants={variants}
              saleEnabled={product.saleEnabled}
              prescriptionRequired={product.prescriptionRequired}
              regulatedSaleEnabled={regulatedSaleEnabled}
              regulatedMessage={setting(settings, "commerce.regulatedMessage")}
              ingredients={product.ingredients}
              format={product.format}
              manufacturer={product.manufacturer}
            />
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.5fr_0.5fr] lg:gap-12">
        <div>
          <section>
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">
              ¿Qué es {product.name}?
            </h2>
            <div
              className="prose-content mt-4"
              dangerouslySetInnerHTML={{ __html: safeLongDescription }}
            />
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">
              Información del producto
            </h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-white">
              <table className="w-full text-left text-sm">
                <caption className="visually-hidden">Características de {product.name}</caption>
                <tbody className="divide-y divide-line">
                  {product.attributes.map((attribute) => (
                    <tr key={attribute.id}>
                      <th scope="row" className="w-1/2 bg-canvas px-4 py-3 font-semibold text-navy-900">
                        {attribute.name}
                      </th>
                      <td className="px-4 py-3 text-muted">{attribute.value}</td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row" className="bg-canvas px-4 py-3 font-semibold text-navy-900">
                      Disponibilidad
                    </th>
                    <td className="px-4 py-3 text-muted">
                      {inStock ? "Disponible en las presentaciones indicadas" : "Agotado temporalmente"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {siblings.length > 0 ? (
            <section className="mt-10">
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">
                Comparar la gama {product.category.name}
              </h2>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-white">
                <table className="w-full min-w-[34rem] text-left text-sm">
                  <thead className="bg-canvas text-[0.65rem] uppercase tracking-widest text-muted">
                    <tr>
                      <th className="px-4 py-3">Producto</th>
                      <th className="px-4 py-3">Principio activo</th>
                      <th className="px-4 py-3">Desde</th>
                      <th className="px-4 py-3" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    <tr className="bg-green-50/40">
                      <td className="px-4 py-3 font-bold text-navy-950">{product.name}</td>
                      <td className="px-4 py-3 text-muted">{product.ingredients}</td>
                      <td className="px-4 py-3 font-bold text-navy-950">{formatEUR(minPrice)}</td>
                      <td className="px-4 py-3 text-xs font-bold text-green-700">Estás aquí</td>
                    </tr>
                    {siblings.map((item) => {
                      const price = Math.min(
                        ...item.variants.filter((variant) => variant.active).map((variant) => toNumber(variant.price)),
                      );
                      return (
                        <tr key={item.id}>
                          <td className="px-4 py-3 font-semibold text-navy-950">
                            <Link href={`/parafarmacia/${item.category.slug}/${item.slug}`}>{item.name}</Link>
                          </td>
                          <td className="px-4 py-3 text-muted">{item.ingredients}</td>
                          <td className="px-4 py-3 text-navy-950">{formatEUR(price)}</td>
                          <td className="px-4 py-3">
                            <Link
                              href={`/parafarmacia/${item.category.slug}/${item.slug}`}
                              className="text-xs font-bold text-green-700 hover:underline"
                            >
                              Ver ficha →
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <Link
                href={`/parafarmacia/${product.category.slug}`}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-green-700"
              >
                Ver todas las presentaciones en {product.category.name}
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </section>
          ) : null}

          <section className="mt-10">
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">Preguntas frecuentes</h2>
            <div className="mt-4">
              <FaqAccordion items={faqItems} />
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-sm font-bold text-navy-950">Resumen de la ficha</p>
            <dl className="mt-3 space-y-2.5 text-xs">
              {[
                ["Categoría", product.category.name],
                ["Concentración", product.concentration ?? "—"],
                ["Formato", product.format ?? "—"],
                ["Fabricante", product.manufacturer ?? "—"],
                ["SKU", product.sku],
                ["Precio desde", formatEUR(minPrice)],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-3">
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-right font-semibold text-navy-950">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-2xl border border-green-500/20 bg-green-50 p-5">
            <p className="text-sm font-bold text-green-700">Aviso de seguridad</p>
            <p className="mt-2 text-xs leading-6 text-green-700/90">
              La información de esta ficha no sustituye la valoración de un profesional sanitario. No
              utilices medicamentos sujetos a prescripción sin supervisión médica.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-sm font-bold text-navy-950">¿Necesitas ayuda?</p>
            <p className="mt-2 text-xs leading-6 text-muted">
              Escríbenos y te orientamos sobre la información disponible del producto.
            </p>
            <Link href="/contacto" className="button-secondary mt-3 !min-h-10 !text-xs">
              Contactar
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 ? (
        <section className="mt-14">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">También te puede interesar</h2>
            <Link
              href={`/parafarmacia/${product.category.slug}`}
              className="text-xs font-bold text-green-700"
            >
              Ver categoría →
            </Link>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.slice(0, 3).map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">Guías relacionadas</h2>
          <Link href="/consejos" className="text-xs font-bold text-green-700">
            Todas las guías →
          </Link>
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/consejos/${post.slug}`}
              className="group overflow-hidden rounded-[1.4rem] border border-line bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="aspect-[16/9] overflow-hidden bg-navy-900">
                <Image
                  src={post.image ?? "/images/blog/disfuncion-erectil.svg"}
                  alt=""
                  width={800}
                  height={450}
                  unoptimized
                  className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4">
                <span className="text-[0.65rem] font-bold uppercase tracking-wide text-green-700">
                  {post.category?.name}
                </span>
                <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-navy-950">{post.title}</h3>
                <p className="mt-2 text-xs text-muted">{post.readingTime} min de lectura</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
