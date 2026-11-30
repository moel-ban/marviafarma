import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import {
  ArrowRight,
  Banknote,
  Lock,
  RotateCcw,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { getCartSummary } from "@/lib/cart";
import { validateCoupon } from "@/lib/coupon";
import { formatEUR } from "@/lib/money";
import { getSettings, setting } from "@/lib/settings";
import { CartLine } from "@/components/cart-line";
import { CouponForm } from "@/components/coupon-form";
import { clearCartAction } from "@/actions/cart";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tu selección",
  description: "Revisa los productos, presentaciones y cantidades antes de continuar con el pedido.",
  robots: { index: false, follow: false },
};

export default async function CartPage() {
  const [cart, settings, cookieStore] = await Promise.all([
    getCartSummary(),
    getSettings(),
    cookies(),
  ]);

  const couponCode = cookieStore.get("meravia_coupon")?.value ?? null;
  const coupon = couponCode && cart.subtotal > 0 ? await validateCoupon(couponCode, cart.subtotal) : null;
  const discount = coupon?.ok ? coupon.discount : 0;
  const total = Math.max(0, Math.round((cart.subtotal - discount) * 100) / 100);

  if (cart.lines.length === 0) {
    return (
      <div className="container-shell py-10 lg:py-16">
        <nav aria-label="Migas de pan" className="text-xs font-semibold text-muted">
          <Link href="/" className="hover:text-navy-950">
            Inicio
          </Link>
          <span className="mx-2 text-line">/</span>
          <span className="text-navy-950">Selección</span>
        </nav>

        <div className="mt-8 grid place-items-center rounded-[2rem] border border-line bg-white px-6 py-16 text-center shadow-sm lg:py-24">
          <span className="grid size-20 place-items-center rounded-full bg-green-50 text-green-700">
            <ShoppingBag className="size-9" aria-hidden />
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-[-0.04em] text-navy-950 sm:text-4xl">
            Tu selección está vacía
          </h1>
          <p className="mt-3 max-w-md text-sm leading-7 text-muted">
            Explora el catálogo, elige la presentación que te interese y añádela a tu selección para
            consultar precios y disponibilidad.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/parafarmacia" className="button-primary">
              Ver productos
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/consejos" className="button-secondary">
              Leer consejos
            </Link>
          </div>
          <div className="mt-10 grid w-full max-w-xl gap-2 text-left sm:grid-cols-3">
            {[
              [Banknote, "Pago contra reembolso"],
              [Truck, "Entrega en 24 h"],
              [RotateCcw, "Devolución 14 días"],
            ].map(([Icon, label]) => {
              const Component = Icon as typeof Banknote;
              return (
                <div
                  key={String(label)}
                  className="flex items-center gap-2 rounded-xl bg-canvas px-3 py-2.5 text-xs font-bold text-navy-900"
                >
                  <Component className="size-4 text-green-700" aria-hidden />
                  {String(label)}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-shell py-8 lg:py-12">
      <nav aria-label="Migas de pan" className="text-xs font-semibold text-muted">
        <Link href="/" className="hover:text-navy-950">
          Inicio
        </Link>
        <span className="mx-2 text-line">/</span>
        <span className="text-navy-950">Selección</span>
      </nav>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-kicker">Tu selección</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.045em] text-navy-950 sm:text-4xl">
            Revisa tu selección
          </h1>
          <p className="mt-2 text-sm text-muted">
            {cart.count} {cart.count === 1 ? "pack seleccionado" : "packs seleccionados"}
          </p>
        </div>
        <form action={clearCartAction}>
          <button
            type="submit"
            className="rounded-full border border-line bg-white px-4 py-2.5 text-xs font-bold text-muted transition hover:border-red-300 hover:text-red-700"
          >
            Vaciar selección
          </button>
        </form>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.55fr_0.45fr] lg:items-start">
        <section
          aria-label="Productos seleccionados"
          className="rounded-[1.6rem] border border-line bg-white p-5 shadow-sm sm:p-6"
        >
          {cart.lines.map((line) => (
            <CartLine key={line.id} {...line} />
          ))}
        </section>

        <aside className="lg:sticky lg:top-28">
          <div className="rounded-[1.6rem] border border-line bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold tracking-tight text-navy-950">Resumen</h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-muted">Productos seleccionados</dt>
                <dd className="font-semibold text-navy-950">{cart.count}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted">Valor de la selección</dt>
                <dd className="font-semibold text-navy-950">{formatEUR(cart.subtotal)}</dd>
              </div>
              {discount > 0 ? (
                <div className="flex items-center justify-between text-green-700">
                  <dt className="font-semibold">Descuento {coupon?.ok ? coupon.code : ""}</dt>
                  <dd className="font-bold">−{formatEUR(discount)}</dd>
                </div>
              ) : null}
              <div className="flex items-center justify-between border-t border-line pt-3 text-base">
                <dt className="font-bold text-navy-950">Total estimado</dt>
                <dd className="font-extrabold text-navy-950">{formatEUR(total)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-xs leading-5 text-muted">
              IVA incluido. El envío se calcula según el destino en el siguiente paso.
            </p>

            <div className="mt-4">
              <CouponForm
                subtotal={cart.subtotal}
                applied={
                  coupon?.ok
                    ? { code: coupon.code, discount: coupon.discount, label: coupon.label }
                    : null
                }
              />
            </div>

            <Link href="/checkout" className="button-primary mt-4 w-full">
              Continuar con el pedido
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/parafarmacia"
              className="mt-2 inline-flex w-full items-center justify-center rounded-full px-4 py-2.5 text-xs font-bold text-muted hover:text-navy-950"
            >
              Seguir explorando
            </Link>

            <div className="mt-5 space-y-2 border-t border-line pt-4 text-xs text-muted">
              <p className="flex items-center gap-2">
                <Lock className="size-3.5 text-green-700" aria-hidden />
                Conexión cifrada. Sin datos de tarjeta.
              </p>
              <p className="flex items-center gap-2">
                <Banknote className="size-3.5 text-green-700" aria-hidden />
                Pago contra reembolso al recibir.
              </p>
              <p className="flex items-center gap-2">
                <Truck className="size-3.5 text-green-700" aria-hidden />
                {setting(settings, "shipping.estimatedDelivery")} · Península
              </p>
            </div>
          </div>

          <p className="mt-4 rounded-2xl bg-green-50 p-4 text-xs leading-6 text-green-700">
            La selección permite conservar los productos, presentaciones y precios que quieres
            consultar. Revisa la presentación, cantidad y precio antes de continuar.
          </p>
        </aside>
      </div>
    </div>
  );
}
