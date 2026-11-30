import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  BookOpen,
  ClipboardCheck,
  FlaskConical,
  PackageCheck,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getSettings, setting } from "@/lib/settings";
import { ProductCard } from "@/components/product-card";
import { FaqAccordion } from "@/components/faq-accordion";
import { NewsletterForm } from "@/components/newsletter-form";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: { absolute: "Saludonnet | Parafarmacia online y salud sexual masculina" },
  description:
    "Saludonnet es una parafarmacia online en España con productos e información responsable sobre salud sexual masculina, sildenafilo, tadalafilo, Kamagra y dapoxetina.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Saludonnet | Parafarmacia online y salud sexual masculina",
    description:
      "Saludonnet es una parafarmacia online en España con productos e información responsable sobre salud sexual masculina, sildenafilo, tadalafilo, Kamagra y dapoxetina.",
    url: "https://www.saludonnet24.es/",
    siteName: "Saludonnet",
    locale: "es_ES",
    images: [{ url: "https://www.saludonnet24.es/images/saludonnet-logo.png", alt: "Saludonnet" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saludonnet | Parafarmacia online y salud sexual masculina",
    description:
      "Saludonnet es una parafarmacia online en España con productos e información responsable sobre salud sexual masculina, sildenafilo, tadalafilo, Kamagra y dapoxetina.",
    images: ["https://www.saludonnet24.es/images/saludonnet-logo.png"],
  },
};

const categoryIcons = [FlaskConical, ShieldCheck, PackageCheck, BookOpen];

const catalogFeatures = [
  ["Precios visibles", "Consulta de forma clara el precio mostrado y, cuando existe, el rango disponible para cada producto."],
  ["Presentaciones claras", "Cada ficha identifica el formato del producto y sus principales características."],
  ["Principio activo", "La composición principal se muestra directamente en las fichas para facilitar la consulta."],
  ["Datos organizados", "Las fichas reúnen nombre, concentración, categoría, fabricante y disponibilidad."],
  ["Información transparente", "Puedes consultar los datos principales antes de acceder a la información detallada del producto."],
  ["Disponibilidad", "El catálogo muestra el estado de disponibilidad asociado a cada referencia."],
  ["Catálogo centralizado", "Todos los productos están organizados desde un único catálogo para mantener la información consistente."],
  ["Consulta rápida", "Los filtros permiten localizar productos por categoría, precio, nombre y disponibilidad."],
];

export default async function HomePage() {
  const settings = await getSettings();

  const [categories, products, posts, faqs] = await Promise.all([
    prisma.category.findMany({
      where: { isActive: true, showInCatalog: true },
      orderBy: { position: "asc" },
    }),
    prisma.product.findMany({
      where: { status: "ACTIVE", visibility: "PUBLIC" },
      include: { images: { orderBy: { position: "asc" } }, category: true, variants: true },
      orderBy: [{ featured: "desc" }, { createdAt: "asc" }],
      take: 8,
    }),
    prisma.blogPost.findMany({
      where: { status: "PUBLISHED" },
      include: { category: true },
      orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
      take: 6,
    }),
    prisma.faq.findMany({
      where: { isActive: true },
      orderBy: [{ category: "asc" }, { position: "asc" }],
      take: 8,
    }),
  ]);

  const featured = products.slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden bg-cream-100">
        <div className="absolute -right-44 -top-56 size-136 rounded-full bg-green-100/70 blur-3xl" aria-hidden />
        <div className="container-shell relative grid items-start gap-6 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:py-10">
          <div>
            <div className="pill border border-green-500/20 bg-white/75 text-green-700 shadow-sm">
              <Sparkles className="size-3.5" aria-hidden />
              {setting(settings, "site.heroKicker")}
            </div>
            <h1 className="display-heading text-balance mt-4 max-w-3xl">
              Saludonnet: tu parafarmacia online.
              <span className="block text-green-700">Información clara sobre salud sexual masculina.</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-muted">
              Consulta productos de parafarmacia, composición, concentraciones, fabricantes y presentaciones de
              sildenafilo, tadalafilo, Kamagra y dapoxetina. Información responsable para España.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link className="button-primary" href="/parafarmacia">
                Ver productos
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link className="button-secondary" href="/consejos">
                Nuestros consejos
              </Link>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2 lg:hidden">
              {[
                [Banknote, "Pago contra reembolso"],
                [Truck, "Envío en 24 h"],
                [BadgeCheck, "Información verificada"],
              ].map(([Icon, label]) => {
                const Component = Icon as typeof Banknote;
                return (
                  <div
                    key={String(label)}
                    className="flex flex-col items-center gap-1.5 rounded-xl border border-line bg-white/80 px-2 py-3 text-center"
                  >
                    <Component className="size-4 text-green-700" aria-hidden />
                    <p className="text-[0.62rem] font-bold leading-4 text-navy-950">{String(label)}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hidden flex-col gap-2 lg:flex">
            <div className="rounded-2xl border border-line bg-white p-4 shadow-sm">
              <p className="text-[0.6rem] font-bold uppercase tracking-widest text-muted">
                Cómo funciona
              </p>
              <div className="mt-3 space-y-3">
                {[
                  [Banknote, "Pago contra reembolso", "Pagas en efectivo al recibir el pedido. Sin tarjeta, sin pago previo."],
                  [Truck, "Envío en 24 h", "Días laborables desde la confirmación del pedido."],
                  [BadgeCheck, "Información verificada", "Cada ficha incluye principio activo, concentración, fabricante y formato."],
                ].map(([Icon, title, text]) => {
                  const Component = Icon as typeof Banknote;
                  return (
                    <div key={String(title)} className="flex items-start gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-green-50 text-green-700">
                        <Component className="size-4" aria-hidden />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-navy-950">{String(title)}</p>
                        <p className="mt-0.5 text-xs leading-5 text-muted">{String(text)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-2xl bg-navy-950 p-4 text-white">
              <p className="text-[0.6rem] font-bold uppercase tracking-widest text-green-100/70">
                Catálogo
              </p>
              <p className="mt-2 text-sm font-bold leading-6">
                Información clara de cada presentación, con precio y disponibilidad visibles.
              </p>
              <Link
                href="/parafarmacia"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-green-100 hover:text-white"
              >
                Explorar catálogo
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white">
        <div className="container-shell grid gap-3 py-5 sm:grid-cols-3">
          {[
            [Banknote, "Pago contra reembolso", "Pagas al recibir. Sin tarjeta ni pago previo."],
            [Truck, "Entrega en 24 h", "Días laborables en toda la Península."],
            [ShieldCheck, "Información responsable", "Catálogo informativo y avisos de seguridad."],
          ].map(([Icon, title, text]) => {
            const Component = Icon as typeof Banknote;
            return (
              <div key={String(title)} className="flex items-center gap-3 rounded-2xl bg-canvas px-4 py-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-green-700 shadow-sm">
                  <Component className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-bold text-navy-950">{String(title)}</p>
                  <p className="text-xs leading-5 text-muted">{String(text)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container-shell pb-16 pt-12 lg:pb-20 lg:pt-16">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Productos destacados</p>
            <h2 className="section-heading text-balance mt-3 max-w-2xl">
              Productos de parafarmacia online
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
              Consulta productos destacados de Saludonnet con su composición, presentación, fabricante,
              disponibilidad y precio mostrado.
            </p>
          </div>
          <Link className="button-secondary shrink-0" href="/parafarmacia">
            Ver todo el catálogo
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="container-shell pb-16 pt-8 lg:pb-24 lg:pt-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Categorías</p>
            <h2 className="section-heading text-balance mt-3">Explora productos de parafarmacia por categoría.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
              Accede directamente a Viagra Genérico, Cialis Genérico, Kamagra o Dapoxetina desde el catálogo
              de Saludonnet.
            </p>
          </div>
          <Link className="button-secondary shrink-0" href="/parafarmacia">
            Ver catálogo completo
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => {
            const Icon = categoryIcons[index % categoryIcons.length];
            return (
              <Link
                key={category.id}
                href={`/parafarmacia/${category.slug}`}
                className="group flex flex-col rounded-[1.4rem] border border-line bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-green-500/40 hover:shadow-lg"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-green-50 text-green-700">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-950">{category.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">{category.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-green-700">
                  Ver productos
                  <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section-pad bg-navy-950 text-white" id="como-funciona">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="section-kicker !text-green-500">Cómo funciona</p>
              <h2 className="section-heading text-balance mt-4 !text-white">
                Cómo comprar en Saludonnet: fácil y responsable.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-6 text-white/60 lg:justify-self-end lg:text-base">
              Sin registro previo obligatorio, sin tarjeta bancaria. Pide lo que necesitas y paga en
              efectivo cuando lo recibas en tu domicilio.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [Search, "Busca tu producto", "Explora nuestro catálogo de parafarmacia por categoría o búsqueda directa."],
              [ShoppingBag, "Añade al carrito", "Elige cantidades y consulta el precio total, con IVA incluido, antes de continuar."],
              [ClipboardCheck, "Confirma tu pedido", "Introduce tu dirección y confirma. Sin tarjeta bancaria, sin registro obligatorio."],
              [PackageCheck, "Recíbelo en casa", "Pagas al recibir. Entrega en 24 h laborables en toda la Península."],
            ].map(([Icon, title, text], index) => {
              const Component = Icon as typeof Search;
              return (
                <article
                  key={String(title)}
                  className="relative rounded-3xl border border-white/10 bg-white/[0.055] p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-xl bg-green-500 text-navy-950">
                      <Component className="size-5" aria-hidden />
                    </span>
                    <span className="text-3xl font-black text-white/10">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 font-bold">{String(title)}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/55">{String(text)}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="section-kicker">Catálogo Saludonnet</p>
            <h2 className="section-heading text-balance mt-3">
              Catálogo de parafarmacia Saludonnet: información organizada.
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted">
              Encuentra rápidamente la composición, presentación, fabricante y disponibilidad.
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {catalogFeatures.map(([title, text], index) => (
              <div key={title} className="rounded-2xl border border-line bg-canvas p-5">
                <span className="text-[0.65rem] font-bold uppercase tracking-widest text-green-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-sm font-bold text-navy-950">{title}</h3>
                <p className="mt-1.5 text-xs leading-6 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white pt-0">
        <div className="container-shell">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">Consejos</p>
              <h2 className="section-heading text-balance mt-3">Guías de salud sexual masculina en Saludonnet.</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
                Información sobre salud sexual masculina, disfunción eréctil, sildenafilo, tadalafilo y
                las principales diferencias entre las opciones disponibles.
              </p>
            </div>
            <Link className="button-secondary shrink-0" href="/consejos">
              Todos los consejos
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group overflow-hidden rounded-[1.4rem] border border-line bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Link href={`/consejos/${post.slug}`} className="block aspect-[16/10] overflow-hidden bg-navy-900">
                  <Image
                    src={post.image ?? "/images/blog/disfuncion-erectil.svg"}
                    alt={post.title}
                    width={1200}
                    height={800}
                    unoptimized
                    className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="p-5">
                  <span className="badge-soft">{post.category?.name ?? "Salud"}</span>
                  <h3 className="mt-3 text-base font-bold leading-snug text-navy-950">
                    <Link href={`/consejos/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted">
                    <span>{post.author}</span>
                    <span>{post.readingTime} min de lectura</span>
                  </div>
                  <Link
                    href={`/consejos/${post.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-green-700"
                  >
                    Leer guía
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-canvas">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="section-kicker">Preguntas frecuentes</p>
            <h2 className="section-heading text-balance mt-3">
              Preguntas frecuentes sobre parafarmacia online.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-muted">
              ¿No encuentras lo que buscas? Consulta nuestro centro de ayuda para obtener más
              información.
            </p>
            <Link className="button-secondary mt-6" href="/ayuda">
              Ir al centro de ayuda
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="container-shell grid gap-4 sm:grid-cols-2">
          {[
            ["AEMPS", "Agencia Española de Medicamentos y Productos Sanitarios", "Fichas técnicas, prospectos e información oficial sobre medicamentos autorizados en España."],
            ["EMA", "Agencia Europea de Medicamentos", "Evaluaciones científicas e informes públicos de medicamentos aprobados en la Unión Europea."],
          ].map(([short, name, text]) => (
            <div key={short} className="flex items-start gap-4 rounded-2xl border border-line bg-canvas p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-950 text-sm font-black text-green-500">
                {short}
              </span>
              <div>
                <p className="text-sm font-bold text-navy-950">{name}</p>
                <p className="mt-1 text-xs leading-6 text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-shell pb-16 lg:pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy-950 px-6 py-12 text-white sm:px-10 lg:px-14">
          <div className="subtle-grid absolute inset-0 opacity-60" aria-hidden />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="section-kicker !text-green-500">Newsletter</p>
              <h2 className="section-heading text-balance mt-3 !text-white">
                {setting(settings, "site.newsletterTitle")}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-white/60">
                {setting(settings, "site.newsletterText")}
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
