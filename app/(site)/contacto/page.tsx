import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Package, ShieldCheck, ShoppingBag } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ContactForm } from "@/components/contact-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/contacto" },
  title: "Contacto",
  description:
    "Contacta con Saludonnet para consultas sobre pedidos, envíos, devoluciones o productos.",
};

type SearchParams = Promise<{ producto?: string }>;

export default async function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  const { producto } = await searchParams;
  const product = producto
    ? await prisma.product.findUnique({ where: { slug: producto }, select: { name: true } })
    : null;

  return (
    <div>
      <section className="border-b border-line bg-cream-100">
        <div className="container-shell py-10 lg:py-14">
          <nav aria-label="Migas de pan" className="text-xs font-semibold text-muted">
            <Link href="/" className="hover:text-navy-950">
              Inicio
            </Link>
            <span className="mx-2 text-line">/</span>
            <span className="text-navy-950">Contacto</span>
          </nav>
          <div className="mt-5 max-w-3xl">
            <p className="section-kicker">Atención al cliente</p>
            <h1 className="display-heading mt-3 !text-[clamp(2.1rem,4.6vw,3.9rem)]">
              Estamos aquí para ayudarte.
            </h1>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              Para consultas sobre pedidos, envíos, devoluciones o cualquier duda sobre nuestros
              productos. El equipo de Saludonnet responde en horario laboral.
            </p>
          </div>
        </div>
      </section>

      <div className="container-shell py-10 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">
              Elige el canal
            </h2>
            <p className="text-sm leading-6 text-muted">
              Selecciona el tema que mejor describe tu consulta para que podamos atenderte de la forma
              más rápida.
            </p>

            <div className="space-y-3">
              <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
                <span className="grid size-10 place-items-center rounded-xl bg-green-50 text-green-700">
                  <Package className="size-5" aria-hidden />
                </span>
                <p className="mt-3 text-sm font-bold text-navy-950">Un pedido o entrega</p>
                <p className="mt-1 text-xs leading-6 text-muted">
                  Escríbenos indicando tu número de pedido y el problema. Respondemos en 24-48 h
                  laborables.
                </p>
                <a
                  href="mailto:saludonnet@saludonnet24.es"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-green-700"
                >
                  <Mail className="size-3.5" aria-hidden />
                  saludonnet@saludonnet24.es
                </a>
              </div>

              <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
                <span className="grid size-10 place-items-center rounded-xl bg-green-50 text-green-700">
                  <ShoppingBag className="size-5" aria-hidden />
                </span>
                <p className="mt-3 text-sm font-bold text-navy-950">Un producto</p>
                <p className="mt-1 text-xs leading-6 text-muted">
                  Si tienes dudas sobre una presentación concreta, escríbenos con la referencia y te
                  orientamos sobre la información disponible.
                </p>
                <Link href="/parafarmacia" className="mt-2 inline-flex text-xs font-bold text-green-700">
                  Ver catálogo →
                </Link>
              </div>

              <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
                <span className="grid size-10 place-items-center rounded-xl bg-green-50 text-green-700">
                  <ShieldCheck className="size-5" aria-hidden />
                </span>
                <p className="mt-3 text-sm font-bold text-navy-950">Privacidad y datos</p>
                <p className="mt-1 text-xs leading-6 text-muted">
                  Para ejercer tus derechos de acceso, rectificación, supresión u oposición, escribe
                  indicando «Protección de datos» en el asunto.
                </p>
                <Link href="/privacidad" className="mt-2 inline-flex text-xs font-bold text-green-700">
                  Política de privacidad →
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-navy-950 p-5 text-white">
              <p className="text-sm font-bold">Horario de atención</p>
              <p className="mt-2 text-xs leading-6 text-white/60">
                Lunes a viernes, 9:00–18:00 (hora peninsular). Los mensajes recibidos fuera de horario
                se responden el siguiente día laborable.
              </p>
            </div>
          </div>

          <div className="rounded-[1.6rem] border border-line bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">
              Escríbenos un mensaje
            </h2>
            <p className="mt-1 text-sm text-muted">
              Completa el formulario y te responderemos por correo electrónico.
            </p>
            <div className="mt-5">
              <ContactForm
                defaultTopic={product ? "producto" : "pedido"}
                productName={product?.name}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
