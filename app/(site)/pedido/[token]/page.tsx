import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  Truck,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDate, formatEUR, orderStatusLabel, toNumber } from "@/lib/money";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pedido confirmado",
  robots: { index: false, follow: false },
};

type Params = Promise<{ token: string }>;
type SearchParams = Promise<{ nuevo?: string }>;

const timeline = ["NEW", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"];

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { token } = await params;
  const query = await searchParams;

  const order = await prisma.order.findUnique({
    where: { token },
    include: {
      items: true,
      history: { orderBy: { createdAt: "asc" } },
      paymentMethod: true,
      shippingMethod: true,
    },
  });

  if (!order) notFound();

  const currentIndex = timeline.indexOf(order.status);
  const cancelled = order.status === "CANCELLED" || order.status === "REFUNDED";

  return (
    <div className="container-shell py-10 lg:py-14">
      {query.nuevo === "1" ? (
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-green-500/25 bg-green-50 px-5 py-4">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green-700" aria-hidden />
          <div>
            <p className="text-sm font-bold text-green-700">Pedido creado correctamente</p>
            <p className="mt-1 text-xs leading-6 text-green-700/90">
              Hemos registrado tu pedido y enviado la confirmación por correo electrónico. Guarda tu
              número de pedido para cualquier consulta.
            </p>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-kicker">Pedido {order.orderNumber}</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.045em] text-navy-950 sm:text-4xl">
            Gracias, {order.firstName}.
          </h1>
          <p className="mt-2 text-sm text-muted">
            Realizado el {formatDate(order.createdAt)} · {orderStatusLabel[order.status]}
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-navy-900 shadow-sm">
          <Package className="size-4 text-green-700" aria-hidden />
          {order.items.length} {order.items.length === 1 ? "producto" : "productos"}
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_0.5fr] lg:items-start">
        <div className="space-y-6">
          <section className="rounded-[1.6rem] border border-line bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold tracking-tight text-navy-950">Estado del pedido</h2>
            {cancelled ? (
              <div className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                Este pedido está {orderStatusLabel[order.status].toLowerCase()}. Escríbenos a
                infosaludonnet@saludonnet24.es si necesitas más información.
              </div>
            ) : (
              <ol className="mt-5 grid gap-3 sm:grid-cols-5">
                {timeline.map((status, index) => {
                  const done = index <= currentIndex;
                  return (
                    <li key={status} className="relative">
                      <div className="flex items-center gap-2 sm:flex-col sm:text-center">
                        <span
                          className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold ${
                            done ? "bg-green-500 text-navy-950" : "bg-canvas text-muted"
                          }`}
                        >
                          {done ? <CheckCircle2 className="size-4" aria-hidden /> : index + 1}
                        </span>
                        <span
                          className={`text-[0.7rem] font-bold ${done ? "text-navy-950" : "text-muted"}`}
                        >
                          {orderStatusLabel[status]}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
            <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-canvas px-4 py-3 text-xs leading-6 text-muted">
              <Clock className="mt-0.5 size-4 shrink-0 text-green-700" aria-hidden />
              <p>
                Entrega estimada: {order.shippingMethod?.estimatedDelivery ?? "24-48 h laborables"}.
                Recibirás el pago contra reembolso en el momento de la entrega.
              </p>
            </div>
          </section>

          <section className="rounded-[1.6rem] border border-line bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold tracking-tight text-navy-950">Productos</h2>
            <div className="mt-4 divide-y divide-line">
              {order.items.map((item) => {
                const snapshot = item.productSnapshot as { image?: string | null };
                return (
                  <div key={item.id} className="flex gap-3 py-4 first:pt-0 last:pb-0">
                    <div className="size-20 shrink-0 overflow-hidden rounded-xl border border-line bg-canvas">
                      <Image
                        src={snapshot.image ?? "/images/products/cenforce-100-mg.svg"}
                        alt=""
                        width={160}
                        height={160}
                        unoptimized
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-navy-950">{item.productName}</p>
                      <p className="mt-0.5 text-xs text-muted">{item.variantName}</p>
                      <p className="mt-0.5 text-[0.65rem] uppercase tracking-wide text-muted">
                        SKU {item.sku} · {item.quantity} pack{item.quantity === 1 ? "" : "s"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-navy-950">{formatEUR(item.total)}</p>
                      <p className="text-[0.65rem] text-muted">{formatEUR(item.unitPrice)} / pack</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.6rem] border border-line bg-white p-5 shadow-sm">
              <h2 className="flex items-center gap-2 text-sm font-bold text-navy-950">
                <MapPin className="size-4 text-green-700" aria-hidden />
                Dirección de entrega
              </h2>
              <address className="mt-3 space-y-0.5 text-xs not-italic leading-6 text-muted">
                <p className="font-semibold text-navy-950">
                  {order.firstName} {order.lastName}
                </p>
                <p>{order.shippingLine1}</p>
                {order.shippingLine2 ? <p>{order.shippingLine2}</p> : null}
                <p>
                  {order.shippingPostalCode} {order.shippingCity}
                </p>
                <p>
                  {order.shippingProvince} · {order.shippingCountry}
                </p>
                <p>{order.phone}</p>
                <p>{order.email}</p>
              </address>
            </div>
            <div className="rounded-[1.6rem] border border-line bg-white p-5 shadow-sm">
              <h2 className="flex items-center gap-2 text-sm font-bold text-navy-950">
                <Banknote className="size-4 text-green-700" aria-hidden />
                Pago
              </h2>
              <p className="mt-3 text-xs font-semibold text-navy-950">
                {order.paymentMethod?.name ?? "Pago contra reembolso"}
              </p>
              <p className="mt-1 text-xs leading-6 text-muted">
                {order.paymentMethod?.description ??
                  "Paga en efectivo o con tarjeta al transportista cuando recibas el pedido."}
              </p>
              <p className="mt-3 inline-flex rounded-full bg-green-50 px-3 py-1 text-[0.65rem] font-bold text-green-700">
                Importe a pagar: {formatEUR(order.total)}
              </p>
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-28">
          <div className="rounded-[1.6rem] border border-line bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold tracking-tight text-navy-950">Resumen</h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="font-semibold text-navy-950">{formatEUR(order.subtotal)}</dd>
              </div>
              {toNumber(order.discountTotal) > 0 ? (
                <div className="flex justify-between text-green-700">
                  <dt className="font-semibold">Descuento</dt>
                  <dd className="font-bold">−{formatEUR(order.discountTotal)}</dd>
                </div>
              ) : null}
              <div className="flex justify-between">
                <dt className="text-muted">Envío</dt>
                <dd className="font-semibold text-navy-950">
                  {toNumber(order.shippingTotal) === 0 ? (
                    <span className="text-green-700">Gratis</span>
                  ) : (
                    formatEUR(order.shippingTotal)
                  )}
                </dd>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-base">
                <dt className="font-bold text-navy-950">Total (IVA incl.)</dt>
                <dd className="font-extrabold text-navy-950">{formatEUR(order.total)}</dd>
              </div>
            </dl>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-canvas px-3 py-2.5 text-xs font-semibold text-muted">
              <Truck className="size-4 text-green-700" aria-hidden />
              {order.shippingMethod?.name ?? "Envío estándar"}
            </div>
            <Link href="/parafarmacia" className="button-primary mt-4 w-full">
              Seguir comprando
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/contacto"
              className="mt-2 inline-flex w-full items-center justify-center rounded-full px-4 py-2.5 text-xs font-bold text-muted hover:text-navy-950"
            >
              Consultar sobre este pedido
            </Link>
          </div>
          <div className="mt-4 rounded-2xl bg-green-50 p-4 text-xs leading-6 text-green-700">
            <p className="font-bold">¿Necesitas modificar algo?</p>
            <p className="mt-1">
              Escríbenos a infosaludonnet@saludonnet24.es indicando el número {order.orderNumber} lo antes
              posible. Si el pedido aún no ha salido, intentaremos ayudarte.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
