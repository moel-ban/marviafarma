"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { subscribeNewsletter, type FormState } from "@/actions/public";

const initial: FormState = { ok: false, message: "" };

export function NewsletterForm({ source = "homepage" }: { source?: string }) {
  const [state, action, pending] = useActionState(subscribeNewsletter, initial);

  return (
    <form action={action} className="w-full">
      <input type="hidden" name="source" value={source} />
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor={`newsletter-${source}`} className="visually-hidden">
          Dirección de correo electrónico
        </label>
        <input
          id={`newsletter-${source}`}
          name="email"
          type="email"
          required
          placeholder="Dirección de correo electrónico"
          className="h-13 min-h-13 w-full rounded-full border border-white/20 bg-white/10 px-5 text-sm text-white placeholder:text-white/45 outline-none transition focus:border-green-500 focus:bg-white/15"
        />
        <button
          type="submit"
          disabled={pending}
          className="button-primary shrink-0 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <span className="relative grid size-4 shrink-0 place-items-center" aria-hidden>
            <Loader2 className={`absolute size-4 animate-spin transition-opacity ${pending ? "opacity-100" : "opacity-0"}`} />
            <Send className={`absolute size-4 transition-opacity ${pending ? "opacity-0" : "opacity-100"}`} />
          </span>
          {pending ? "Enviando…" : "Suscribirme"}
        </button>
      </div>
      {state.message ? (
        <p
          className={`mt-3 flex items-center gap-2 text-sm font-semibold ${
            state.ok ? "text-green-100" : "text-red-200"
          }`}
          role="status"
        >
          {state.ok ? <CheckCircle2 className="size-4" aria-hidden /> : null}
          {state.message}
        </p>
      ) : null}
      <p className="mt-3 text-xs leading-5 text-white/45">
        Al suscribirte, aceptas recibir comunicaciones opcionales de Meravia Farma. Puedes darte de
        baja en cualquier momento.
      </p>
    </form>
  );
}
