import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { getCartSummary } from "@/lib/cart";
import { validateCoupon } from "@/lib/coupon";
import { resolveShipping } from "@/lib/shipping";
import { prisma } from "@/lib/prisma";
import { CheckoutFlow } from "@/components/checkout-flow";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Finalizar pedido",
  description: "Completa tus datos de entrega y confirma el pedido con pago contra reembolso.",
  robots: { index: false, follow: false },
};

export default async function CheckoutPage() {
  const [cart, cookieStore, methods] = await Promise.all([
    getCartSummary(),
    cookies(),
    prisma.paymentMethod.findMany({
      where: { isActive: true },
      orderBy: { position: "asc" },
    }),
  ]);

  if (cart.lines.length === 0) {
    return (
      <div className="container-shell py-10 lg:py-16">
        <div className="grid place-items-center rounded-[2rem] border border-line bg-white px-6 py-16 text-center shadow-sm lg:py-24">
          <span className="grid size-20 place-items-center rounded-full bg-green-50 text-green-700">
            <ShoppingBag className="size-9" aria-hidden />
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-[-0.04em] text-navy-950">
            No hay productos en tu selección
          </h1>
          <p className="mt-3 max-w-md text-sm leading-7 text-muted">
            Para finalizar un pedido, añade primero productos de parafarmacia de libre acceso a tu
            selección.
          </p>
          <Link href="/parafarmacia" className="button-primary mt-7">
            Ver productos
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    );
  }

  const couponCode = cookieStore.get("meravia_coupon")?.value ?? null;
  const coupon = couponCode ? await validateCoupon(couponCode, cart.subtotal) : null;
  const discount = coupon?.ok ? coupon.discount : 0;

  const shipping = await resolveShipping({
    country: "ES",
    province: "Madrid",
    postalCode: "28001",
    subtotal: Math.max(0, cart.subtotal - discount),
  });

  return (
    <div className="container-shell py-8 lg:py-12">
      <nav aria-label="Migas de pan" className="text-xs font-semibold text-muted">
        <Link href="/" className="hover:text-navy-950">
          Inicio
        </Link>
        <span className="mx-2 text-line">/</span>
        <Link href="/carrito" className="hover:text-navy-950">
          Selección
        </Link>
        <span className="mx-2 text-line">/</span>
        <span className="text-navy-950">Finalizar pedido</span>
      </nav>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="section-kicker">Pago seguro · Meravia Farma</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.045em] text-navy-950 sm:text-4xl">
            Finalizar pedido
          </h1>
        </div>
        <p className="rounded-full bg-white px-4 py-2 text-xs font-bold text-muted shadow-sm">
          Pago contra reembolso · sin tarjeta bancaria
        </p>
      </div>

      <div className="mt-6">
        <CheckoutFlow
          lines={cart.lines.map((line) => ({
            id: line.id,
            name: line.productName,
            variantName: line.variantName,
            image: line.image,
            quantity: line.quantity,
            unitPrice: line.unitPrice,
            lineTotal: line.lineTotal,
            slug: line.productSlug,
            categorySlug: line.categorySlug,
          }))}
          subtotal={cart.subtotal}
          discount={discount}
          couponCode={coupon?.ok ? coupon.code : null}
          paymentMethods={methods.map((method) => ({
            code: method.code,
            name: method.name,
            description: method.description ?? "",
            instructions: method.instructions ?? "",
            fee: Number(method.fee),
          }))}
          defaultShipping={{
            price: shipping.price,
            methodName: shipping.methodName,
            estimatedDelivery: shipping.estimatedDelivery,
            isFree: shipping.isFree,
            freeThreshold: shipping.freeThreshold,
            zoneName: shipping.zoneName,
          }}
        />
      </div>
    </div>
  );
}
