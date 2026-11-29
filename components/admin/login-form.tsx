"use client";

import Link from "next/link";
import { useActionState } from "react";
import { ArrowLeft, Loader2, LockKeyhole, Mail } from "lucide-react";
import { loginAction, type LoginState } from "@/actions/auth";
import { Logo } from "@/components/logo";

const initial: LoginState = { ok: false, message: "" };

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(loginAction, initial);

  return (
    <form action={action} className="mt-7 space-y-4">
      <input type="hidden" name="next" value={next} />
      <div>
        <label htmlFor="admin-email" className="field-label">
          Correo electrónico
        </label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <input
            id="admin-email"
            name="email"
            type="email"
            required
            autoComplete="username"
            placeholder="infosaludonnet@saludonnet24.es"
            className="field-input pl-10"
          />
        </div>
      </div>
      <div>
        <label htmlFor="admin-password" className="field-label">
          Contraseña
        </label>
        <div className="relative">
          <LockKeyhole
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <input
            id="admin-password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            placeholder="••••••••"
            className="field-input pl-10"
          />
        </div>
      </div>

      {state.message ? (
        <p
          role="alert"
          className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold leading-5 text-red-700"
        >
          {state.message}
        </p>
      ) : null}

      <button type="submit" disabled={pending} className="button-primary w-full disabled:opacity-70">
        {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
        {pending ? "Comprobando…" : "Acceder al panel"}
      </button>

      <Link
        href="/"
        className="inline-flex w-full items-center justify-center gap-1.5 pt-1 text-xs font-bold text-muted hover:text-navy-950"
      >
        <ArrowLeft className="size-3.5" aria-hidden />
        Volver a la tienda
      </Link>
    </form>
  );
}
