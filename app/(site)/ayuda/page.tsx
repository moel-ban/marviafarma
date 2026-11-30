import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  BookOpen,
  CreditCard,
  Mail,
  Package,
  RotateCcw,
  Search,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { FaqAccordion } from "@/components/faq-accordion";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/ayuda" },
  title: "Centro de ayuda",
  description:
    "Respuestas sobre pedidos, envíos, devoluciones y pago contra reembolso en Saludonnet.",
};

type SearchParams = Promise<{ q?: string }>;

const topics = [
  {
    id: "pedidos",
    icon: Package,
    title: "Pedidos",
    text: "Cómo hacer un pedido, modificarlo o consultar su estado.",
  },
  {
    id: "envios",
    icon: Truck,
    title: "Envíos y entregas",
    text: "Plazos, zonas de cobertura y coordinación con el repartidor.",
  },
  {
    id: "devoluciones",
    icon: RotateCcw,
    title: "Devoluciones",
    text: "Política de 14 días y cómo iniciar una devolución.",
  },
  {
    id: "pagos",
    icon: Banknote,
    title: "Pago contra reembolso",
    text: "Cómo funciona el pago en efectivo al recibir el pedido.",
  },
  {
    id: "privacidad",
    icon: ShieldCheck,
    title: "Privacidad y datos",
    text: "RGPD, LOPDGDD y cómo ejercer tus derechos.",
  },
  {
    id: "productos",
    icon: BookOpen,
    title: "Productos e información",
    text: "Composición, disponibilidad y límites de la venta online.",
  },
];

const helpFaqs = [
  {
    category: "pedidos",
    question: "¿Cómo hago un pedido?",
    answer:
      "Elige la presentación en la ficha del producto, añádela a tu selección y pulsa «Continuar con el pedido». Completa tus datos de entrega, revisa el resumen y confirma. No necesitas crear una cuenta.",
  },
  {
    category: "pedidos",
    question: "¿Puedo modificar o cancelar un pedido?",
    answer:
      "Escríbenos lo antes posible a saludonnet@saludonnet24.es indicando el número de pedido. Si aún no ha salido del almacén, intentaremos modificarlo o cancelarlo. Una vez enviado, deberás seguir el proceso de devolución.",
  },
  {
    category: "pedidos",
    question: "¿Cómo consulto el estado de mi pedido?",
    answer:
      "Puedes usar la página «Consultar pedido» con tu número de pedido y el correo electrónico de compra. También recibirás actualizaciones por correo electrónico cuando cambie el estado.",
  },
  {
    category: "envios",
    question: "¿Cuánto tarda la entrega?",
    answer:
      "El plazo orientativo es de 24-48 horas laborables en la Península desde la confirmación. Baleares suele requerir 48-72 horas laborables y Canarias, Ceuta y Melilla entre 3 y 5 días laborables. El plazo aplicable se muestra antes de confirmar el pedido.",
  },
  {
    category: "envios",
    question: "¿Cuánto cuesta el envío?",
    answer:
      "El envío estándar en la Península es gratuito. En Baleares el coste es de 5,95 € y en Canarias, Ceuta y Melilla de 12,95 €, con envío gratuito a partir de los umbrales configurados. El importe exacto se calcula según la dirección y se muestra antes de confirmar.",
  },
  {
    category: "envios",
    question: "¿A qué zonas enviáis?",
    answer:
      "Enviamos a toda España peninsular, Baleares, Canarias, Ceuta y Melilla. Las condiciones y plazos pueden variar según la zona. No realizamos envíos internacionales en la configuración actual.",
  },
  {
    category: "devoluciones",
    question: "¿Cómo funciona la devolución de 14 días?",
    answer:
      "Dispones de 14 días naturales desde la recepción para ejercer el derecho de desistimiento, conforme al artículo 102 del Real Decreto Legislativo 1/2007. El producto debe estar sin abrir, en perfecto estado y con su embalaje original. Escríbenos para iniciar el proceso.",
  },
  {
    category: "devoluciones",
    question: "¿Quién asume los gastos de devolución?",
    answer:
      "Los gastos de devolución corren a cargo del cliente, salvo que el producto presente un defecto o se haya enviado por error. En ese caso, Saludonnet asume el coste y coordina la recogida.",
  },
  {
    category: "pagos",
    question: "¿Cómo funciona el pago contra reembolso?",
    answer:
      "Abonas el importe al transportista en el momento de la entrega, en efectivo o con tarjeta según el repartidor. No se realiza ningún cargo por adelantado ni se solicitan datos de tarjeta en la web.",
  },
  {
    category: "pagos",
    question: "¿Hay algún recargo por pago contra reembolso?",
    answer:
      "La configuración actual no aplica recargo por pago contra reembolso. Si en el futuro se añadiera una comisión, se mostraría de forma desglosada antes de confirmar el pedido.",
  },
  {
    category: "privacidad",
    question: "¿Cómo ejercito mis derechos de protección de datos?",
    answer:
      "Puedes solicitar acceso, rectificación, supresión, oposición, limitación o portabilidad escribiendo a saludonnet@saludonnet24.es. Responderemos en el plazo previsto por el RGPD. Consulta la política de privacidad para más detalle.",
  },
  {
    category: "productos",
    question: "¿Puedo comprar medicamentos con receta en la web?",
    answer:
      "No. Los productos sujetos a prescripción se muestran únicamente con finalidad informativa y no se habilitan para la venta online. Solo los productos de parafarmacia de libre acceso pueden añadirse a la cesta.",
  },
  {
    category: "productos",
    question: "¿La información de las fichas sustituye una consulta médica?",
    answer:
      "No. La información del catálogo y de las guías es divulgativa y no sustituye la valoración de un profesional sanitario. Consulta siempre antes de iniciar o modificar un tratamiento.",
  },
];

export default async function HelpPage({ searchParams }: { searchParams: SearchParams }) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();

  const faqs = query
    ? helpFaqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(query) || faq.answer.toLowerCase().includes(query),
      )
    : helpFaqs;

  const dbFaqs = await prisma.faq.findMany({
    where: { isActive: true },
    orderBy: [{ category: "asc" }, { position: "asc" }],
    take: 10,
  });

  return (
    <div>
      <section className="border-b border-line bg-cream-100">
        <div className="container-shell py-10 lg:py-14">
          <nav aria-label="Migas de pan" className="text-xs font-semibold text-muted">
            <Link href="/" className="hover:text-navy-950">
              Inicio
            </Link>
            <span className="mx-2 text-line">/</span>
            <span className="text-navy-950">Centro de ayuda</span>
          </nav>
          <div className="mt-5 max-w-2xl">
            <p className="section-kicker">¿En qué podemos ayudarte?</p>
            <h1 className="display-heading mt-3 !text-[clamp(2.1rem,4.6vw,3.8rem)]">Centro de ayuda</h1>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              Encuentra respuestas sobre pedidos, envíos, devoluciones y pago contra reembolso. Si no
              encuentras lo que buscas, escríbenos a{" "}
              <a href="mailto:saludonnet@saludonnet24.es" className="font-bold text-green-700">
                saludonnet@saludonnet24.es
              </a>
              .
            </p>
          </div>
          <form action="/ayuda" className="relative mt-6 max-w-xl">
            <label htmlFor="help-search" className="visually-hidden">
              Buscar en el centro de ayuda
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted"
              aria-hidden
            />
            <input
              id="help-search"
              name="q"
              type="search"
              defaultValue={q}
              placeholder="Buscar en el centro de ayuda..."
              className="h-13 w-full rounded-full border border-line bg-white pl-11 pr-28 text-sm shadow-sm outline-none focus:border-green-500"
            />
            <button type="submit" className="absolute right-1.5 top-1/2 h-10 -translate-y-1/2 rounded-full bg-navy-950 px-5 text-xs font-bold text-white">
              Buscar
            </button>
          </form>
        </div>
      </section>

      <div className="container-shell py-10 lg:py-14">
        <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">Temas de ayuda</h2>
        <p className="mt-1 text-sm text-muted">¿Qué necesitas saber?</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => {
            const Icon = topic.icon;
            return (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="group rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-green-500/40 hover:shadow-lg"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-green-50 text-green-700">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-sm font-bold text-navy-950">{topic.title}</h3>
                <p className="mt-1.5 text-xs leading-6 text-muted">{topic.text}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-green-700">
                  Ver información
                  <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </a>
            );
          })}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.5fr_0.5fr] lg:items-start">
          <div>
            {query ? (
              <p className="mb-4 text-sm font-semibold text-muted">
                {faqs.length} {faqs.length === 1 ? "resultado" : "resultados"} para «{q}»
              </p>
            ) : null}
            <div id="pedidos" className="space-y-10">
              {topics.map((topic) => {
                const items = faqs.filter((faq) => faq.category === topic.id);
                if (items.length === 0) return null;
                return (
                  <section key={topic.id} id={`${topic.id}-preguntas`}>
                    <h2 className="text-xl font-bold tracking-[-0.03em] text-navy-950">
                      {topic.title}
                    </h2>
                    <div className="mt-4">
                      <FaqAccordion items={items} />
                    </div>
                  </section>
                );
              })}
              {faqs.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-line bg-white p-10 text-center">
                  <p className="text-sm font-bold text-navy-950">No hemos encontrado respuestas</p>
                  <p className="mt-2 text-xs text-muted">
                    Prueba con otra palabra o escríbenos directamente.
                  </p>
                  <Link href="/contacto" className="button-secondary mt-5 !min-h-10 !text-xs">
                    Contactar
                  </Link>
                </div>
              ) : null}
            </div>

            <section className="mt-12">
              <h2 className="text-xl font-bold tracking-[-0.03em] text-navy-950">
                Preguntas generales
              </h2>
              <div className="mt-4">
                <FaqAccordion items={dbFaqs} />
              </div>
            </section>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
              <span className="grid size-11 place-items-center rounded-xl bg-green-50 text-green-700">
                <Mail className="size-5" aria-hidden />
              </span>
              <h2 className="mt-4 text-sm font-bold text-navy-950">¿No encuentras tu respuesta?</h2>
              <p className="mt-1.5 text-xs leading-6 text-muted">
                Escríbenos y te respondemos en 24-48 h laborables. Incluye tu número de pedido si la
                consulta está relacionada con una compra.
              </p>
              <Link href="/contacto" className="button-primary mt-4 w-full !min-h-11 !text-xs">
                Contactar
              </Link>
            </div>
            <div className="rounded-2xl bg-navy-950 p-5 text-white">
              <p className="flex items-center gap-2 text-sm font-bold">
                <CreditCard className="size-4 text-green-500" aria-hidden />
                Pago contra reembolso
              </p>
              <p className="mt-2 text-xs leading-6 text-white/60">
                No se solicitan datos bancarios. Pagas al transportista cuando recibes el pedido.
              </p>
            </div>
            <div className="rounded-2xl bg-green-50 p-5 text-green-700">
              <p className="flex items-center gap-2 text-sm font-bold">
                <Truck className="size-4" aria-hidden />
                Envío discreto
              </p>
              <p className="mt-2 text-xs leading-6">
                Los pedidos se preparan sin indicaciones visibles del contenido en el exterior.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
