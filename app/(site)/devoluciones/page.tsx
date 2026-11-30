import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, Mail, RotateCcw, XCircle } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/devoluciones" },
  title: "Devoluciones",
  description:
    "Política de devoluciones y derecho de desistimiento de 14 días de Saludonnet.",
};

export default function ReturnsPage() {
  return (
    <div>
      <section className="border-b border-line bg-cream-100">
        <div className="container-shell py-10 lg:py-14">
          <nav aria-label="Migas de pan" className="text-xs font-semibold text-muted">
            <Link href="/" className="hover:text-navy-950">
              Inicio
            </Link>
            <span className="mx-2 text-line">/</span>
            <span className="text-navy-950">Devoluciones</span>
          </nav>
          <div className="mt-5 max-w-3xl">
            <p className="section-kicker">Devoluciones</p>
            <h1 className="display-heading mt-3 !text-[clamp(2.1rem,4.6vw,3.9rem)]">
              14 días para cambiar de opinión.
            </h1>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              Puedes ejercer el derecho de desistimiento en los 14 días naturales siguientes a la
              recepción del pedido, conforme al artículo 102 del Real Decreto Legislativo 1/2007.
            </p>
          </div>
        </div>
      </section>

      <div className="container-shell py-10 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <div className="space-y-6">
            <section className="rounded-[1.6rem] border border-line bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">
                Condiciones de la devolución
              </h2>
              <div className="prose-content mt-3">
                <p>
                  El producto debe estar sin abrir, en perfecto estado y con su embalaje original. Por
                  motivos de protección de la salud y higiene, no se aceptan devoluciones de productos
                  que hayan sido abiertos o manipulados, salvo defecto de fabricación.
                </p>
                <p>
                  Antes de devolver un producto, escríbenos a saludonnet@saludonnet24.es indicando el número
                  de pedido, el producto y el motivo. Te confirmaremos la dirección de devolución y las
                  instrucciones aplicables.
                </p>
                <p>
                  Los gastos de devolución corren a cargo del cliente, salvo que el producto presente un
                  defecto, haya llegado dañado o se haya enviado por error. En esos casos, Saludonnet
                  asume el coste y coordina la recogida.
                </p>
              </div>
            </section>

            <section className="rounded-[1.6rem] border border-line bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">
                Cómo iniciar una devolución
              </h2>
              <ol className="mt-5 space-y-4">
                {[
                  ["Escríbenos", "Envía un correo a saludonnet@saludonnet24.es con el número de pedido y el motivo de la devolución."],
                  ["Recibe instrucciones", "Te confirmaremos si la devolución es válida y la dirección de envío."],
                  ["Envía el producto", "Empaqueta el producto sin abrir y con el embalaje original. Conserva el justificante de envío."],
                  ["Revisión y reembolso", "Cuando recibamos el producto, comprobaremos su estado y tramitaremos el reembolso en un plazo máximo de 14 días."],
                ].map(([title, text], index) => (
                  <li key={title} className="flex gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-green-50 text-xs font-bold text-green-700">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-navy-950">{title}</p>
                      <p className="mt-0.5 text-xs leading-6 text-muted">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-[1.6rem] border border-line bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">
                Reembolsos
              </h2>
              <div className="prose-content mt-3">
                <p>
                  El reembolso se realiza por el mismo medio de pago utilizado, adaptado al pago contra
                  reembolso. Como no se cobra por adelantado, si el pedido fue abonado en efectivo al
                  transportista, solicitaremos un número de cuenta para realizar la transferencia.
                </p>
                <p>
                  Incluimos el reembolso de los gastos de envío estándar cuando la devolución afecta a
                  todos los productos del pedido y se ejerce el derecho de desistimiento. No se
                  reembolsan los gastos de envío adicionales derivados de una elección distinta a la
                  modalidad estándar.
                </p>
              </div>
            </section>

            <section className="rounded-[1.6rem] border border-line bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">
                Excepciones
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                <li className="flex gap-2">
                  <XCircle className="mt-0.5 size-4 shrink-0 text-red-500" aria-hidden />
                  Productos abiertos, manipulados o sin embalaje original, salvo defecto.
                </li>
                <li className="flex gap-2">
                  <XCircle className="mt-0.5 size-4 shrink-0 text-red-500" aria-hidden />
                  Productos personalizados o encargados específicamente para el cliente.
                </li>
                <li className="flex gap-2">
                  <XCircle className="mt-0.5 size-4 shrink-0 text-red-500" aria-hidden />
                  Productos sujetos a prescripción: no se comercializan online, por lo que no generan
                  pedidos sujetos a esta política.
                </li>
              </ul>
            </section>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <RotateCcw className="size-5 text-green-700" aria-hidden />
              <p className="mt-3 text-sm font-bold text-navy-950">Plazo de 14 días</p>
              <p className="mt-1.5 text-xs leading-6 text-muted">
                Desde la recepción del pedido. El envío de vuelta debe realizarse sin demora una vez
                confirmada la devolución.
              </p>
            </div>
            <div className="rounded-2xl bg-navy-950 p-6 text-white">
              <Clock className="size-5 text-green-500" aria-hidden />
              <p className="mt-3 text-sm font-bold">Plazo de reembolso</p>
              <p className="mt-2 text-xs leading-6 text-white/60">
                Hasta 14 días desde que recibimos el producto o desde que acreditamos la devolución.
              </p>
            </div>
            <div className="rounded-2xl bg-green-50 p-6 text-green-700">
              <Mail className="size-5" aria-hidden />
              <p className="mt-3 text-sm font-bold">Iniciar devolución</p>
              <p className="mt-1.5 text-xs leading-6">
                Escríbenos con el número de pedido y el motivo.
              </p>
              <a
                href="mailto:saludonnet@saludonnet24.es"
                className="mt-3 inline-flex text-xs font-bold underline underline-offset-2"
              >
                saludonnet@saludonnet24.es
              </a>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <p className="flex items-center gap-2 text-xs font-bold text-navy-950">
                <CheckCircle2 className="size-4 text-green-700" aria-hidden />
                Garantía legal
              </p>
              <p className="mt-2 text-xs leading-6 text-muted">
                Si el producto presenta un defecto, contacta con nosotros. Aplicamos la garantía legal
                conforme a la normativa de consumo.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
