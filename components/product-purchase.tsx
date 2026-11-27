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
  Truck,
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
};

export function ProductPurchase({
  productName,
  productSlug,
  variants,
  saleEnabled,
  prescriptionRequired,
  regulatedMessage,
  regulatedSaleEnabled = false,
}: {
  productName: string;
  productSlug: string;
  variants: PurchaseVariant[];
  saleEnabled: boolean;
  prescriptionRequired: boolean;
  regulatedMessage: string;
  regulatedSaleEnabled?: boolean;
}) {
  const defaultVariant =
    variants.find((variant) => variant.stock > 0) ?? variants[0] ?? null;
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

  return (
    <div className="rounded-[1.6rem] border border-line bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[0.68rem] font-bold uppercase tracking-widest text-muted">
            Precio · IVA incluido
          </p>
          <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
            <span className="text-3xl font-extrabold tracking-tight text-navy-950">
              {selected ? formatEUR(selected.price) : "—"}
            </span>
            {selected?.compareAtPrice ? (
              <span className="text-sm text-muted line-through">
                {formatEUR(selected.compareAtPrice)}
              </span>
            ) : null}
            {saving > 0 ? (
              <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-700">
                Ahorras {formatEUR(saving)}
              </span>
            ) : null}
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
            selected && selected.stock > 0
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${
              selected && selected.stock > 0 ? "bg-green-500" : "bg-red-500"
            }`}
            aria-hidden
          />
          {selected && selected.stock > 0
            ? `Disponible · ${selected.stock} uds.`
            : "Agotado temporalmente"}
        </span>
      </div>

      <div className="mt-5">
        <p className="text-xs font-bold uppercase tracking-widest text-muted">
          Presentación · {selected?.sku ?? ""}
        </p>
        <div className="mt-2 grid gap-2 sm:grid-cols-3" role="group" aria-label="Presentaciones">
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
                className={`rounded-2xl border px-3 py-3 text-left transition ${
                  active
                    ? "border-green-500 bg-green-50/60 shadow-[0_0_0_3px_rgba(22,164,122,0.12)]"
                    : "border-line bg-white hover:border-green-500/50"
                }`}
              >
                <span className="block text-sm font-bold text-navy-950">{variant.name}</span>
                <span className="mt-0.5 block text-xs text-muted">{formatEUR(variant.price)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="inline-flex h-13 items-center justify-between rounded-full border border-line bg-canvas px-2 sm:w-40">
          <button
            type="button"
            aria-label="Reducir cantidad"
            disabled={quantity <= 1}
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            className="grid size-9 place-items-center rounded-full text-navy-900 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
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
            className="grid size-9 place-items-center rounded-full text-navy-900 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="size-4" aria-hidden />
          </button>
        </div>

        {canBuy ? (
          <button
            type="button"
            onClick={handleAdd}
            disabled={pending}
            className="button-primary flex-1 disabled:cursor-not-allowed disabled:opacity-70"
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

      <ul className="mt-5 grid gap-2 border-t border-line pt-4 text-xs text-muted">
        <li className="flex items-center gap-2">
          <Truck className="size-4 text-green-700" aria-hidden />
          Envío discreto en España · Pago contra reembolso
        </li>
        <li className="flex items-center gap-2">
          <Check className="size-4 text-green-700" aria-hidden />
          El precio cambia según la presentación seleccionada
        </li>
        <li className="flex items-center gap-2">
          <Check className="size-4 text-green-700" aria-hidden />
          Devolución de 14 días en productos no abiertos
        </li>
      </ul>
    </div>
  );
}
