"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import { removeCartItem, updateCartItem } from "@/actions/cart";
import { formatEUR } from "@/lib/money";

export type CartLineProps = {
  id: string;
  productName: string;
  productSlug: string;
  categorySlug: string;
  variantName: string;
  sku: string;
  image: string;
  unitPrice: number;
  quantity: number;
  stock: number;
  lineTotal: number;
};

export function CartLine(props: CartLineProps) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(props.quantity);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const max = Math.max(1, Math.min(10, props.stock));

  const change = (next: number) => {
    setQuantity(next);
    setError(null);
    startTransition(async () => {
      const result = await updateCartItem({ itemId: props.id, quantity: next });
      if (!result.ok) {
        setError(result.message);
        setQuantity(props.quantity);
        return;
      }
      router.refresh();
    });
  };

  const remove = () => {
    setError(null);
    startTransition(async () => {
      await removeCartItem(props.id);
      router.refresh();
    });
  };

  return (
    <div className="flex gap-3 border-b border-line py-5 first:pt-0 last:border-0 last:pb-0 sm:gap-5">
      <Link
        href={`/parafarmacia/${props.categorySlug}/${props.productSlug}`}
        className="size-24 shrink-0 overflow-hidden rounded-2xl border border-line bg-canvas sm:size-28"
      >
        <Image
          src={props.image}
          alt={props.productName}
          width={240}
          height={240}
          unoptimized
          className="size-full object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/parafarmacia/${props.categorySlug}/${props.productSlug}`}
              className="block truncate text-sm font-bold text-navy-950 hover:underline sm:text-base"
            >
              {props.productName}
            </Link>
            <p className="mt-0.5 text-xs font-semibold text-muted">{props.variantName}</p>
            <p className="mt-0.5 text-[0.65rem] uppercase tracking-wide text-muted">SKU {props.sku}</p>
          </div>
          <p className="shrink-0 text-sm font-extrabold text-navy-950">{formatEUR(props.lineTotal)}</p>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-muted">
            Packs
            <select
              aria-label={`Número de packs de ${props.productName}, ${props.variantName}`}
              value={quantity}
              disabled={pending}
              onChange={(event) => change(Number(event.target.value))}
              className="h-9 rounded-full border border-line bg-white px-3 text-sm font-bold text-navy-950"
            >
              {Array.from({ length: max }, (_, index) => index + 1).map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>
          <span className="text-xs text-muted">{formatEUR(props.unitPrice)} por pack</span>
          <button
            type="button"
            onClick={remove}
            disabled={pending}
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-bold text-muted transition hover:text-red-700 disabled:opacity-50"
          >
            {pending ? (
              <Loader2 className="size-3.5 animate-spin" aria-hidden />
            ) : (
              <Trash2 className="size-3.5" aria-hidden />
            )}
            Eliminar
          </button>
        </div>
        {error ? <p className="mt-2 text-xs font-semibold text-red-700">{error}</p> : null}
      </div>
    </div>
  );
}
