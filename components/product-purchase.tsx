"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import {
  Check,
  Loader2,
  Minus,
  Plus,
  ShieldAlert,
  ShoppingBag,
} from "lucide-react";
import { addToCart } from "@/actions/cart";
import { formatEUR } from "@/lib/money";

export type PurchaseVariant = {
  id: string;
  name: string;
  sku: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  units: number;
  isDefault?: boolean;
};

export function ProductPurchase({
  productName,
  productSlug,
  variants,
  saleEnabled,
  prescriptionRequired,
  regulatedMessage,
  regulatedSaleEnabled = false,
  ingredients,
  format,
  manufacturer,
}: {
  productName: string;
  productSlug: string;
  variants: PurchaseVariant[];
  saleEnabled: boolean;
  prescriptionRequired: boolean;
  regulatedMessage: string;
  regulatedSaleEnabled?: boolean;
  ingredients?: string | null;
  format?: string | null;
  manufacturer?: string | null;
}) {
  const defaultVariant =
    variants.find((variant) => variant.isDefault && variant.stock > 0) ??
    variants.find((variant) => variant.stock > 0) ??
    variants[0] ??
    null;
  const [selectedId, setSelectedId] = useState(defaultVariant?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [pending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const selected = useMemo(
    () => variants.find((variant) => variant.id === selectedId) ?? defaultVariant,
    [selectedId, variants, defaultVariant],
  );

  const maxQuantity = Math.min(10, selected?.stock ?? 1);
  const canBuy =
    saleEnabled &&
    (!prescriptionRequired || regulatedSaleEnabled) &&
    Boolean(selected) &&
    (selected?.stock ?? 0) > 0;
  const saving =
    selected?.compareAtPrice && selected.compareAtPrice > selected.price
      ? selected.compareAtPrice - selected.price
      : 0;

  const handleAdd = () => {
    if (!selected) return;
    setFeedback(null);
    startTransition(async () => {
      const result = await addToCart({ variantId: selected.id, quantity });
      setFeedback({ ok: result.ok, message: result.message });
      if (result.ok) setQuantity(1);
    });
  };

  const packLabel = selected?.name ? `Pack de ${selected.name.toLowerCase()}` : "Pack";

  return (
    <div className="rounded-[1.8rem] border border-line bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-lg font-extrabold tracking-[-0.02em] text-navy-900">
        Cantidad: {selected?.name ?? "—"}
      </h2>

      <div className="mt-5 flex gap-2.5 overflow-x-auto pb-1" role="group" aria-label="Presentaciones">
        {variants.map((variant) => {
          const active = variant.id === selected?.id;
          return (
            <button
              key={variant.id}
              type="button"
              onClick={() => {
                setSelectedId(variant.id);
                setQuantity(1);
                setFeedback(null);
              }}
              aria-pressed={active}
              className={`min-h-16 flex-1 whitespace-nowrap rounded-full border px-4 py-3 text-sm font-bold transition ${
                active
                  ? "border-navy-900 bg-navy-900 text-white shadow-[0_5px_12px_rgba(7,29,42,0.18)]"
                  : "border-line bg-white text-navy-800 hover:border-navy-900"
              }`}
            >
              {variant.name}
            </button>
          );
        })}
      </div>

      <div className="mt-7 rounded-[1.35rem] bg-green-50/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Precio</p>
              {saving > 0 ? (
                <span className="rounded-full bg-orange-500 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase text-white">
                  Oferta
                </span>
              ) : null}
            </div>
            <div className="mt-2 flex flex-wrap items-baseline gap-3">
              <span className="text-[2.55rem] font-extrabold leading-none tracking-[-0.055em] text-navy-900">
                {selected ? formatEUR(selected.price) : "—"}
              </span>
              {selected?.compareAtPrice ? (
                <span className="text-base text-muted line-through">
                  {formatEUR(selected.compareAtPrice)}
                </span>
              ) : null}
            </div>
            <p className="mt-3 text-sm font-semibold text-muted">{packLabel}</p>
            {format ? <p className="mt-1 text-sm text-muted">{format}</p> : null}
          </div>
          <span className="inline-flex items-center gap-2 pt-1 text-sm font-bold text-green-700">
            <span className="size-2 rounded-full bg-green-700" aria-hidden />
            {selected && selected.stock > 0 ? "Disponible" : "Agotado"}
          </span>
        </div>
        {saving > 0 ? (
          <p className="mt-5 border-t border-green-700/10 pt-5 text-lg font-bold text-orange-600">
            Ahorras {formatEUR(saving)}
          </p>
        ) : null}
      </div>

      <p className="mt-7 text-xs font-bold uppercase tracking-[0.14em] text-muted">
        Número de packs
      </p>
      <div className="mt-3 flex flex-col gap-3.5 sm:flex-row sm:items-center">
        <div className="inline-flex h-[4.5rem] items-center justify-between rounded-full border border-line bg-canvas px-2 sm:w-52">
          <button
            type="button"
            aria-label="Reducir cantidad"
            disabled={quantity <= 1}
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            className="grid size-10 place-items-center rounded-full text-navy-900 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus className="size-4" aria-hidden />
          </button>
          <span className="text-sm font-bold" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Aumentar cantidad"
            disabled={quantity >= maxQuantity}
            onClick={() => setQuantity((value) => Math.min(maxQuantity, value + 1))}
            className="grid size-10 place-items-center rounded-full text-navy-900 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="size-4" aria-hidden />
          </button>
        </div>

        {canBuy ? (
          <button
            type="button"
            onClick={handleAdd}
            disabled={pending}
            className="button-primary min-h-[4.5rem] flex-1 text-base disabled:cursor-not-allowed disabled:opacity-70"
          >
            <span className="relative grid size-4 shrink-0 place-items-center" aria-hidden>
              <Loader2 className={`absolute size-4 animate-spin transition-opacity ${pending ? "opacity-100" : "opacity-0"}`} />
              <ShoppingBag className={`absolute size-4 transition-opacity ${pending ? "opacity-0" : "opacity-100"}`} />
            </span>
            {pending ? "Añadiendo…" : "Añadir a mi selección"}
          </button>
        ) : (
          <Link href={`/contacto?producto=${productSlug}`} className="button-secondary flex-1">
            Solicitar información
          </Link>
        )}
      </div>

      {feedback ? (
        <div
          role="status"
          className={`mt-3 flex items-start gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold ${
            feedback.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
          }`}
        >
          {feedback.ok ? <Check className="mt-0.5 size-4 shrink-0" aria-hidden /> : null}
          <span>
            {feedback.message}
            {feedback.ok ? (
              <>
                {" "}
                <Link href="/carrito" className="underline underline-offset-2">
                  Ver mi selección
                </Link>
              </>
            ) : null}
          </span>
        </div>
      ) : null}

      {!saleEnabled || (prescriptionRequired && !regulatedSaleEnabled) ? (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-xs leading-5 text-amber-800">
          <ShieldAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p>{regulatedMessage}</p>
        </div>
      ) : null}

      {ingredients ? (
        <div className="mt-7 rounded-[1.35rem] border border-line bg-white px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Ingrediente activo</p>
          <p className="mt-2 text-lg font-bold text-navy-900">{ingredients}</p>
        </div>
      ) : null}
      {manufacturer ? (
        <div className="mt-4 rounded-[1.35rem] border border-line bg-white px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Fabricante</p>
          <p className="mt-2 text-lg font-bold text-navy-900">{manufacturer}</p>
        </div>
      ) : null}

      <ul className="mt-5 grid gap-2 border-t border-line pt-5 text-sm text-muted">
        <li>Envío discreto en España · Pago contra reembolso</li>
        <li>Devolución de 14 días en productos no abiertos</li>
      </ul>
    </div>
  );
}
