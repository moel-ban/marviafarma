import type { Metadata } from "next";
import Link from "next/link";
import { Banknote, Clock, MapPin, PackageCheck, Truck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatEUR, toNumber } from "@/lib/money";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/envios" },
  title: "Envíos y entregas",
  description:
    "Zonas de cobertura, plazos y costes de envío de Saludonnet, con pago contra reembolso.",
};

export default async function ShippingPage() {
  const zones = await prisma.shippingZone.findMany({
    where: { isActive: true },
    include: { methods: { where: { isActive: true }, orderBy: { position: "asc" } } },
    orderBy: { name: "asc" },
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
            <span className="text-navy-950">Envíos</span>
          </nav>
          <div className="mt-5 max-w-3xl">
            <p className="section-kicker">Envíos y entregas</p>
            <h1 className="display-heading mt-3 !text-[clamp(2.1rem,4.6vw,3.9rem)]">
              Plazos claros, sin sorpresas.
            </h1>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              Preparamos los pedidos de forma discreta y coordinamos la entrega con el transportista.
              El coste del envío se calcula según la dirección y se muestra antes de confirmar el
              pedido.
            </p>
          </div>
        </div>
      </section>

      <div className="container-shell py-10 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <div>
            <section className="rounded-[1.6rem] border border-line bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">
                Zonas, plazos y costes
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Tarifas vigentes configuradas en la tienda. Los umbrales de envío gratuito se aplican
                sobre el subtotal después de descuentos.
              </p>
              <div className="mt-5 space-y-4">
                {zones.map((zone) => (
                  <div key={zone.id} className="overflow-hidden rounded-2xl border border-line">
                    <div className="flex items-center gap-2 bg-canvas px-4 py-3">
                      <MapPin className="size-4 text-green-700" aria-hidden />
                      <p className="text-sm font-bold text-navy-950">{zone.name}</p>
                    </div>
                    <div className="divide-y divide-line">
                      {zone.methods.map((method) => (
                        <div key={method.id} className="grid gap-1 px-4 py-3 sm:grid-cols-[1.2fr_0.8fr_0.8fr] sm:items-center">
                          <div>
                            <p className="text-sm font-semibold text-navy-950">{method.name}</p>
                            <p className="text-xs text-muted">{method.description}</p>
                          </div>
                          <p className="text-xs text-muted">
                            <span className="font-bold text-navy-950">
                              {toNumber(method.price) === 0 ? "Gratis" : formatEUR(method.price)}
                            </span>
                          </p>
                          <p className="text-xs text-muted">{method.estimatedDelivery}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-6 text-muted">
                Los plazos se cuentan en días laborables desde la confirmación del pedido. Los pedidos
                realizados después de las 14:00 o en fin de semana pueden prepararse el siguiente día
                laborable. Las condiciones definitivas se muestran en el checkout antes de confirmar.
              </p>
            </section>

            <section className="mt-6 rounded-[1.6rem] border border-line bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">
                Cómo preparamos tu pedido
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {[
                  [PackageCheck, "Preparación discreta", "El embalaje no muestra el contenido ni el nombre de los productos."],
                  [Truck, "Entrega coordinada", "El transportista contacta contigo para acordar la entrega."],
                  [Banknote, "Pago al recibir", "Abonas el importe en el momento de la entrega, sin cargos previos."],
                ].map(([Icon, title, text], index) => {
                  const Component = Icon as typeof Truck;
                  return (
                    <div key={String(title)} className="rounded-xl bg-canvas p-4">
                      <div className="flex items-center justify-between">
                        <Component className="size-5 text-green-700" aria-hidden />
                        <span className="text-xs font-black text-line">0{index + 1}</span>
                      </div>
                      <p className="mt-3 text-xs font-bold text-navy-950">{String(title)}</p>
                      <p className="mt-1 text-[0.7rem] leading-5 text-muted">{String(text)}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="mt-6 rounded-[1.6rem] border border-line bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">
                Incidencias en la entrega
              </h2>
              <div className="prose-content mt-3">
                <p>
                  Si el transportista no puede entregar el pedido, dejará un aviso o intentará
                  contactarte por teléfono. Revisa que el número facilitado sea correcto.
                </p>
                <p>
                  Si el paquete llega dañado, no lo aceptes sin comprobar el estado o indícalo al
                  transportista. Después, escríbenos a saludonnet@saludonnet24.es con el número de pedido y
                  fotografías para que podamos ayudarte.
                </p>
                <p>
                  Si el pedido se devuelve al almacén por ausencia o dirección incorrecta, nos
                  pondremos en contacto para acordar un nuevo envío. Los gastos del segundo envío
                  pueden correr a cargo del cliente.
                </p>
              </div>
            </section>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28">
            <div className="rounded-2xl bg-navy-950 p-6 text-white">
              <Clock className="size-5 text-green-500" aria-hidden />
              <p className="mt-3 text-sm font-bold">Plazo orientativo</p>
              <p className="mt-2 text-xs leading-6 text-white/60">
                24-48 h laborables en la Península. Baleares 48-72 h y Canarias, Ceuta y Melilla 3-5
                días laborables.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <p className="text-sm font-bold text-navy-950">¿Tienes un pedido en curso?</p>
              <p className="mt-1.5 text-xs leading-6 text-muted">
                Consulta el estado con tu número de pedido y el correo de compra.
              </p>
              <Link href="/pedido" className="button-secondary mt-4 w-full !min-h-10 !text-xs">
                Consultar pedido
              </Link>
            </div>
            <div className="rounded-2xl bg-green-50 p-6 text-green-700">
              <p className="text-sm font-bold">Devoluciones</p>
              <p className="mt-2 text-xs leading-6">
                Dispones de 14 días naturales para ejercer el derecho de desistimiento.
              </p>
              <Link href="/devoluciones" className="mt-3 inline-flex text-xs font-bold">
                Ver política →
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
