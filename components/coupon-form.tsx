"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { BadgePercent, Loader2, X } from "lucide-react";
import { applyCoupon, removeCoupon } from "@/actions/cart";
import { formatEUR } from "@/lib/money";

export function CouponForm({
  subtotal,
  applied,
}: {
  subtotal: number;
  applied: { code: string; discount: number; label: string } | null;
}) {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  if (applied) {
    return (
      <div className="rounded-xl border border-green-500/30 bg-green-50 p-3">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-xs font-bold text-green-700">
            <BadgePercent className="size-4" aria-hidden />
            {applied.code} · {applied.label}
          </p>
          <button
            type="button"
            disabled={pending}
            onClick={() =>
              startTransition(async () => {
                await removeCoupon();
                router.refresh();
              })
            }
            aria-label="Quitar cupón"
            className="grid size-7 place-items-center rounded-full bg-white text-green-700"
          >
            <span className="relative grid size-3.5 place-items-center">
              <Loader2 className={`absolute size-3.5 animate-spin transition-opacity ${pending ? "opacity-100" : "opacity-0"}`} />
              <X className={`absolute size-3.5 transition-opacity ${pending ? "opacity-0" : "opacity-100"}`} />
            </span>
          </button>
        </div>
        <p className="mt-1 text-xs font-semibold text-green-700">
          Descuento aplicado: −{formatEUR(applied.discount)}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setMessage(null);
        startTransition(async () => {
          const result = await applyCoupon(code, subtotal);
          if (!result.ok) {
            setMessage(result.message);
            return;
          }
          setCode("");
          router.refresh();
        });
      }}
      className="rounded-xl border border-line bg-canvas p-3"
    >
      <label htmlFor="coupon-code" className="text-xs font-bold text-navy-950">
        ¿Tienes un código de descuento?
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="coupon-code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="Ej. BIENVENIDA10"
          className="h-10 min-w-0 flex-1 rounded-full border border-line bg-white px-3.5 text-sm outline-none focus:border-green-500"
        />
        <button
          type="submit"
          disabled={pending || !code.trim()}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-navy-950 px-4 text-xs font-bold text-white disabled:opacity-50"
        >
          {pending ? <Loader2 className="size-3.5 animate-spin" aria-hidden /> : null}
          Aplicar
        </button>
      </div>
      {message ? <p className="mt-2 text-xs font-semibold text-red-700">{message}</p> : null}
    </form>
  );
}
