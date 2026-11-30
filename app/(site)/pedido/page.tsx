import type { Metadata } from "next";
import Link from "next/link";
import { PackageSearch } from "lucide-react";
import { OrderLookupForm } from "@/components/order-lookup-form";

export const metadata: Metadata = {
  alternates: { canonical: "/pedido" },
  title: "Consultar pedido",
  description: "Consulta el estado de tu pedido con el número de pedido y tu correo electrónico.",
  robots: { index: false, follow: false },
};

export default function OrderLookupPage() {
  return (
    <div className="container-shell py-10 lg:py-16">
      <nav aria-label="Migas de pan" className="text-xs font-semibold text-muted">
        <Link href="/" className="hover:text-navy-950">
          Inicio
        </Link>
        <span className="mx-2 text-line">/</span>
        <span className="text-navy-950">Consultar pedido</span>
      </nav>

      <div className="mx-auto mt-8 max-w-lg rounded-[1.8rem] border border-line bg-white p-6 shadow-sm sm:p-8">
        <span className="grid size-14 place-items-center rounded-2xl bg-green-50 text-green-700">
          <PackageSearch className="size-7" aria-hidden />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold tracking-[-0.04em] text-navy-950 sm:text-3xl">
          Consulta tu pedido
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Introduce el número de pedido que recibiste al confirmar la compra y el correo electrónico
          asociado.
        </p>
        <OrderLookupForm />
        <p className="mt-5 text-center text-xs leading-5 text-muted">
          ¿No encuentras tu número de pedido? Escríbenos a{" "}
          <a href="mailto:saludonnet@saludonnet24.es" className="font-bold text-green-700">
            saludonnet@saludonnet24.es
          </a>
        </p>
      </div>
    </div>
  );
}
