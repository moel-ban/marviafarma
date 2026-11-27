"use client";

import { useActionState } from "react";
import { Loader2, Search } from "lucide-react";
import { lookupOrder } from "@/actions/order-lookup";
import type { FormState } from "@/actions/public";

const initial: FormState = { ok: false, message: "" };

export function OrderLookupForm() {
  const [state, action, pending] = useActionState(lookupOrder, initial);

  return (
    <form action={action} className="mt-6 space-y-4">
      <div>
        <label htmlFor="orderNumber" className="field-label">
          Número de pedido
        </label>
        <input
          id="orderNumber"
          name="orderNumber"
          required
          placeholder="MFA-2026-0001"
          className="field-input"
        />
      </div>
      <div>
        <label htmlFor="orderEmail" className="field-label">
          Correo electrónico
        </label>
        <input
          id="orderEmail"
          name="email"
          type="email"
          required
          placeholder="El correo utilizado al comprar"
          className="field-input"
        />
      </div>
      {state.message ? (
        <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold leading-5 text-red-700" role="alert">
          {state.message}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className="button-primary w-full disabled:opacity-70">
        <span className="relative grid size-4 shrink-0 place-items-center" aria-hidden>
          <Loader2 className={`absolute size-4 animate-spin transition-opacity ${pending ? "opacity-100" : "opacity-0"}`} />
          <Search className={`absolute size-4 transition-opacity ${pending ? "opacity-0" : "opacity-100"}`} />
        </span>
        {pending ? "Buscando…" : "Consultar pedido"}
      </button>
    </form>
  );
}
