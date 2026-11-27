"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  ChevronRight,
  Loader2,
  Lock,
  MapPin,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { placeOrder } from "@/actions/checkout";
import type { FormState } from "@/actions/public";
import { formatEUR } from "@/lib/money";
import { PROVINCES } from "@/lib/provinces";

type Line = {
  id: string;
  name: string;
  variantName: string;
  image: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  slug: string;
  categorySlug: string;
};

type PaymentMethod = {
  code: string;
  name: string;
  description: string;
  instructions: string;
  fee: number;
};

type ShippingQuote = {
  price: number;
  methodName: string;
  estimatedDelivery: string;
  isFree: boolean;
  freeThreshold: number | null;
  zoneName: string;
};

const initial: FormState = { ok: false, message: "" };

const steps = ["Resumen", "Entrega", "Confirmar"] as const;

export function CheckoutFlow({
  lines,
  subtotal,
  discount,
  couponCode,
  paymentMethods,
  defaultShipping,
}: {
  lines: Line[];
  subtotal: number;
  discount: number;
  couponCode: string | null;
  paymentMethods: PaymentMethod[];
  defaultShipping: ShippingQuote;
}) {
  const [state, formAction, pending] = useActionState(placeOrder, initial);
  const [step, setStep] = useState(0);
  const [province, setProvince] = useState("Madrid");
  const [postalCode, setPostalCode] = useState("");
  const [shipping, setShipping] = useState<ShippingQuote>(defaultShipping);
  const [quotePending, setQuotePending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const total = useMemo(
    () => Math.round((subtotal - discount + shipping.price) * 100) / 100,
    [subtotal, discount, shipping.price],
  );

  useEffect(() => {
    if (step !== 2) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        setQuotePending(true);
        const params = new URLSearchParams({
          country: "ES",
          province,
          postalCode,
          subtotal: String(Math.max(0, subtotal - discount)),
        });
        const response = await fetch(`/api/shipping?${params.toString()}`, {
          signal: controller.signal,
        });
        if (!response.ok) return;
        const quote = (await response.json()) as ShippingQuote;
        setShipping(quote);
      } catch {
        // Keep the previous quote if the request is aborted.
      } finally {
        setQuotePending(false);
      }
    }, 250);
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [step, province, postalCode, subtotal, discount]);

  useEffect(() => {
    if (!state.errors) return;
    const addressKeys = ["firstName", "lastName", "email", "phone", "line1", "postalCode", "city", "province"];
    if (addressKeys.some((key) => state.errors?.[key])) setStep(1);
    else setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [state]);

  const goToStep3 = () => {
    if (!formRef.current) return;
    if (!formRef.current.reportValidity()) return;
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <form ref={formRef} action={formAction} className="grid gap-6 lg:grid-cols-[1.5fr_0.5fr] lg:items-start">
      <div>
        <ol className="flex items-center gap-2 rounded-full border border-line bg-white p-1.5 shadow-sm">
          {steps.map((label, index) => {
            const active = index === step;
            const done = index < step;
            return (
              <li key={label} className="flex flex-1 items-center">
                <button
                  type="button"
                  onClick={() => {
                    if (index < step) setStep(index);
                  }}
                  className={`flex w-full items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? "bg-navy-950 text-white"
                      : done
                        ? "text-green-700 hover:bg-green-50"
                        : "text-muted"
                  }`}
                >
                  <span
                    className={`grid size-6 place-items-center rounded-full text-[0.65rem] ${
                      active
                        ? "bg-green-500 text-navy-950"
                        : done
                          ? "bg-green-50 text-green-700"
                          : "bg-canvas text-muted"
                    }`}
                  >
                    {done ? <Check className="size-3.5" aria-hidden /> : index + 1}
                  </span>
                  <span className="hidden sm:inline">{label}</span>
                </button>
                {index < steps.length - 1 ? (
                  <ChevronRight className="mx-0.5 size-3.5 shrink-0 text-line" aria-hidden />
                ) : null}
              </li>
            );
          })}
        </ol>

        {state.message && !state.ok ? (
          <div
            role="alert"
            className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
          >
            {state.message}
          </div>
        ) : null}

        <div className={step === 0 ? "mt-4 block" : "hidden"}>
          <section className="rounded-[1.6rem] border border-line bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold tracking-tight text-navy-950">Resumen del pedido</h2>
            <p className="mt-1 text-sm text-muted">Revisa las presentaciones y cantidades antes de continuar.</p>
            <div className="mt-4 divide-y divide-line">
              {lines.map((line) => (
                <div key={line.id} className="flex gap-3 py-4 first:pt-0">
                  <div className="size-20 shrink-0 overflow-hidden rounded-xl border border-line bg-canvas">
                    <Image
                      src={line.image}
                      alt=""
                      width={160}
                      height={160}
                      unoptimized
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-navy-950">{line.name}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {line.variantName} · {line.quantity} pack{line.quantity === 1 ? "" : "s"}
                    </p>
                    <p className="mt-1 text-xs text-muted">{formatEUR(line.unitPrice)} / pack</p>
                  </div>
                  <p className="text-sm font-bold text-navy-950">{formatEUR(line.lineTotal)}</p>
                </div>
              ))}
            </div>
            {couponCode ? (
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700">
                <Check className="size-3.5" aria-hidden />
                Cupón {couponCode} aplicado
              </p>
            ) : null}
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
              <Link href="/carrito" className="button-secondary">
                <ArrowLeft className="size-4" aria-hidden />
                Editar selección
              </Link>
              <button type="button" onClick={() => setStep(1)} className="button-primary">
                Continuar con la entrega
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </div>
          </section>
        </div>

        <div className={step === 1 ? "mt-4 block" : "hidden"}>
          <section className="rounded-[1.6rem] border border-line bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold tracking-tight text-navy-950">Datos de entrega</h2>
            <p className="mt-1 text-sm text-muted">
              Introduce tus datos de contacto y la dirección donde quieres recibir el pedido.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Nombre" name="firstName" autoComplete="given-name" error={state.errors?.firstName} />
              <Field label="Apellidos" name="lastName" autoComplete="family-name" error={state.errors?.lastName} />
              <Field
                label="Correo electrónico"
                name="email"
                type="email"
                autoComplete="email"
                error={state.errors?.email}
              />
              <Field
                label="Teléfono"
                name="phone"
                type="tel"
                autoComplete="tel"
                hint="Para poder contactarte"
                error={state.errors?.phone}
              />
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm font-bold text-navy-950">
              <MapPin className="size-4 text-green-700" aria-hidden />
              Dirección de entrega
            </div>

            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field
                  label="Dirección"
                  name="line1"
                  autoComplete="address-line1"
                  placeholder="Calle, número, piso"
                  error={state.errors?.line1}
                />
              </div>
              <div className="sm:col-span-2">
                <Field
                  label="Información adicional (opcional)"
                  name="line2"
                  autoComplete="address-line2"
                  required={false}
                  placeholder="Portal, escalera, indicaciones para el repartidor"
                />
              </div>
              <Field
                label="Código postal"
                name="postalCode"
                autoComplete="postal-code"
                inputMode="numeric"
                value={postalCode}
                onChange={setPostalCode}
                error={state.errors?.postalCode}
              />
              <Field
                label="Ciudad"
                name="city"
                autoComplete="address-level2"
                error={state.errors?.city}
              />
              <div>
                <label htmlFor="province" className="field-label">
                  Provincia
                </label>
                <select
                  id="province"
                  name="province"
                  value={province}
                  onChange={(event) => setProvince(event.target.value)}
                  className="field-input"
                >
                  {PROVINCES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {state.errors?.province ? <p className="field-error">{state.errors.province}</p> : null}
              </div>
              <div>
                <label htmlFor="country" className="field-label">
                  País
                </label>
                <select id="country" name="country" defaultValue="ES" className="field-input">
                  <option value="ES">España</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
              <button type="button" onClick={() => setStep(0)} className="button-secondary">
                <ArrowLeft className="size-4" aria-hidden />
                Atrás
              </button>
              <button type="button" onClick={goToStep3} className="button-primary">
                Continuar
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </div>
          </section>
        </div>

        <div className={step === 2 ? "mt-4 block" : "hidden"}>
          <section className="rounded-[1.6rem] border border-line bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold tracking-tight text-navy-950">Confirma tu pedido</h2>
            <p className="mt-1 text-sm text-muted">
              Elige el método de pago y revisa la información antes de confirmar.
            </p>

            <div className="mt-5 space-y-2.5">
              {paymentMethods.map((method, index) => (
                <label
                  key={method.code}
                  className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line bg-canvas p-4 transition has-[:checked]:border-green-500 has-[:checked]:bg-green-50/60"
                >
                  <input
                    type="radio"
                    name="paymentMethodCode"
                    value={method.code}
                    defaultChecked={index === 0}
                    className="mt-0.5 size-4 accent-green-600"
                  />
                  <span>
                    <span className="flex items-center gap-2 text-sm font-bold text-navy-950">
                      <Banknote className="size-4 text-green-700" aria-hidden />
                      {method.name}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-muted">{method.description}</span>
                    {method.instructions ? (
                      <span className="mt-1 block text-[0.7rem] leading-5 text-green-700">
                        {method.instructions}
                      </span>
                    ) : null}
                  </span>
                </label>
              ))}
              {state.errors?.paymentMethodCode ? (
                <p className="field-error">{state.errors.paymentMethodCode}</p>
              ) : null}
            </div>

            <div className="mt-5">
              <label htmlFor="notes" className="field-label">
                Notas para el pedido (opcional)
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                placeholder="Horario de entrega, indicaciones o cualquier detalle que debamos saber."
                className="field-input resize-y"
              />
            </div>

            <div className="mt-5 space-y-3 rounded-2xl border border-line bg-canvas p-4">
              <label className="flex items-start gap-2.5 text-xs leading-5 text-muted">
                <input type="checkbox" name="acceptTerms" className="mt-0.5 size-4 accent-green-600" />
                <span>
                  He leído y acepto los{" "}
                  <Link href="/terminos" className="font-bold text-green-700 underline underline-offset-2">
                    términos y condiciones
                  </Link>{" "}
                  de compra.
                </span>
              </label>
              {state.errors?.acceptTerms ? <p className="field-error">{state.errors.acceptTerms}</p> : null}
              <label className="flex items-start gap-2.5 text-xs leading-5 text-muted">
                <input type="checkbox" name="acceptPrivacy" className="mt-0.5 size-4 accent-green-600" />
                <span>
                  He leído la{" "}
                  <Link href="/privacidad" className="font-bold text-green-700 underline underline-offset-2">
                    política de privacidad
                  </Link>{" "}
                  y acepto el tratamiento de mis datos para gestionar el pedido.
                </span>
              </label>
              {state.errors?.acceptPrivacy ? <p className="field-error">{state.errors.acceptPrivacy}</p> : null}
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
              <button type="button" onClick={() => setStep(1)} className="button-secondary">
                <ArrowLeft className="size-4" aria-hidden />
                Atrás
              </button>
              <button type="submit" disabled={pending} className="button-primary disabled:opacity-70">
                <span className="relative grid size-4 shrink-0 place-items-center" aria-hidden>
                  <Loader2 className={`absolute size-4 animate-spin transition-opacity ${pending ? "opacity-100" : "opacity-0"}`} />
                  <Lock className={`absolute size-4 transition-opacity ${pending ? "opacity-0" : "opacity-100"}`} />
                </span>
                {pending ? "Creando pedido…" : "Confirmar pedido"}
              </button>
            </div>
            <p className="mt-3 text-center text-[0.7rem] leading-5 text-muted sm:text-right">
              Al confirmar se crea el pedido y se te mostrará un número de seguimiento. No se realiza
              ningún cargo por adelantado.
            </p>
          </section>
        </div>
      </div>

      <aside className="lg:sticky lg:top-28">
        <div className="rounded-[1.6rem] border border-line bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold tracking-tight text-navy-950">Resumen del pedido</h2>
          <div className="mt-4 space-y-3">
            {lines.map((line) => (
              <div key={line.id} className="flex gap-3">
                <div className="size-14 shrink-0 overflow-hidden rounded-lg border border-line bg-canvas">
                  <Image
                    src={line.image}
                    alt=""
                    width={100}
                    height={100}
                    unoptimized
                    className="size-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-navy-950">{line.name}</p>
                  <p className="text-[0.65rem] text-muted">
                    {line.variantName} · {line.quantity} pack{line.quantity === 1 ? "" : "s"}
                  </p>
                </div>
                <p className="text-xs font-bold text-navy-950">{formatEUR(line.lineTotal)}</p>
              </div>
            ))}
          </div>

          <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd className="font-semibold text-navy-950">{formatEUR(subtotal)}</dd>
            </div>
            {discount > 0 ? (
              <div className="flex justify-between text-green-700">
                <dt className="font-semibold">Descuento {couponCode}</dt>
                <dd className="font-bold">−{formatEUR(discount)}</dd>
              </div>
            ) : null}
            <div className="flex justify-between">
              <dt className="text-muted">Envío</dt>
              <dd className="text-right font-semibold text-navy-950">
                {step < 2 ? (
                  <span className="text-xs font-semibold text-muted">Según destino</span>
                ) : quotePending ? (
                  <Loader2 className="ml-auto size-4 animate-spin text-muted" aria-label="Calculando envío" />
                ) : shipping.price === 0 ? (
                  <span className="text-green-700">Gratis</span>
                ) : (
                  formatEUR(shipping.price)
                )}
              </dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-base">
              <dt className="font-bold text-navy-950">Total (IVA incl.)</dt>
              <dd className="font-extrabold text-navy-950">{formatEUR(total)}</dd>
            </div>
          </dl>

          {step === 2 && !quotePending ? (
            <div className="mt-3 rounded-xl bg-canvas p-3 text-xs leading-5 text-muted">
              <p className="flex items-center gap-1.5 font-bold text-navy-950">
                <Truck className="size-3.5 text-green-700" aria-hidden />
                {shipping.methodName}
              </p>
              <p className="mt-1">
                {shipping.estimatedDelivery} · {shipping.zoneName}
              </p>
              {shipping.freeThreshold && shipping.freeThreshold > 0 && !shipping.isFree ? (
                <p className="mt-1">
                  Envío gratuito a partir de {formatEUR(shipping.freeThreshold)}.
                </p>
              ) : null}
            </div>
          ) : null}

          <div className="mt-4 space-y-2 border-t border-line pt-4 text-xs text-muted">
            <p className="flex items-center gap-2">
              <ShieldCheck className="size-3.5 text-green-700" aria-hidden />
              Pago seguro · Meravia Farma
            </p>
            <p className="flex items-center gap-2">
              <Banknote className="size-3.5 text-green-700" aria-hidden />
              Pago contra reembolso · sin tarjeta bancaria
            </p>
          </div>
        </div>
        <Link
          href="/ayuda"
          className="mt-3 flex items-center justify-center gap-1.5 text-xs font-bold text-muted hover:text-navy-950"
        >
          ¿Necesitas ayuda con tu pedido?
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </aside>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  placeholder,
  hint,
  error,
  required = true,
  inputMode,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  inputMode?: "numeric" | "text" | "tel" | "email";
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={name} className="field-label">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        inputMode={inputMode}
        value={value}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
        aria-invalid={Boolean(error)}
        className={`field-input ${error ? "!border-red-400" : ""}`}
      />
      {hint && !error ? <p className="mt-1 text-[0.7rem] text-muted">{hint}</p> : null}
      {error ? <p className="field-error">{error}</p> : null}
    </div>
  );
}
