"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { sendContactMessage, type FormState } from "@/actions/public";

const initial: FormState = { ok: false, message: "" };

export function ContactForm({
  defaultTopic = "pedido",
  productName,
}: {
  defaultTopic?: string;
  productName?: string;
}) {
  const [state, action, pending] = useActionState(sendContactMessage, initial);

  return (
    <form action={action} className="space-y-4">
      {productName ? (
        <div className="rounded-xl border border-green-500/20 bg-green-50 px-4 py-3 text-xs font-semibold text-green-700">
          Consulta sobre: {productName}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="field-label">
            Nombre
          </label>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            placeholder="Tu nombre"
            className="field-input"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="field-label">
            Correo electrónico
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="tu@correo.com"
            className="field-input"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-topic" className="field-label">
            Motivo de la consulta
          </label>
          <select id="contact-topic" name="topic" defaultValue={defaultTopic} className="field-input">
            <option value="pedido">Un pedido o entrega</option>
            <option value="producto">Un producto</option>
            <option value="privacidad">Privacidad y datos</option>
            <option value="otro">Otro motivo</option>
          </select>
        </div>
        <div>
          <label htmlFor="contact-order" className="field-label">
            Número de pedido (opcional)
          </label>
          <input
            id="contact-order"
            name="orderNumber"
            placeholder="MFA-2026-0001"
            className="field-input"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="field-label">
          Mensaje
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          minLength={10}
          placeholder="Cuéntanos qué necesitas. Si es sobre un pedido, incluye el número y el detalle."
          className="field-input resize-y"
        />
      </div>

      {state.message ? (
        <div
          role="status"
          className={`flex items-start gap-2 rounded-xl px-4 py-3 text-sm font-semibold ${
            state.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
          }`}
        >
          {state.ok ? <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden /> : null}
          {state.message}
        </div>
      ) : null}

      <button type="submit" disabled={pending} className="button-primary w-full disabled:opacity-70">
        <span className="relative grid size-4 shrink-0 place-items-center" aria-hidden>
          <Loader2 className={`absolute size-4 animate-spin transition-opacity ${pending ? "opacity-100" : "opacity-0"}`} />
          <Send className={`absolute size-4 transition-opacity ${pending ? "opacity-0" : "opacity-100"}`} />
        </span>
        {pending ? "Enviando…" : "Enviar mensaje"}
      </button>
      <p className="text-center text-[0.7rem] leading-5 text-muted">
        Al enviar el formulario aceptas nuestra política de privacidad. Respondemos en 24-48 h
        laborables.
      </p>
    </form>
  );
}
