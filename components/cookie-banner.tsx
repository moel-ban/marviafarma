"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cookie, X } from "lucide-react";

const KEY = "meravia_cookie_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const decide = (value: "all" | "essential") => {
    try {
      window.localStorage.setItem(KEY, value);
    } catch {
      // Ignore storage failures; the banner will simply reappear next visit.
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-[70] sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-md">
      <div className="rounded-2xl border border-line bg-white p-4 shadow-2xl">
        <div className="flex items-start gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-green-50 text-green-700">
            <Cookie className="size-4" aria-hidden />
          </span>
          <div className="flex-1">
            <p className="text-sm font-bold text-navy-950">Cookies y privacidad</p>
            <p className="mt-1 text-xs leading-5 text-muted">
              Usamos cookies técnicas necesarias para la cesta y la seguridad. No usamos cookies
              publicitarias. Puedes aceptar o mantener solo las esenciales.{" "}
              <Link href="/cookies" className="font-bold text-green-700 underline underline-offset-2">
                Más información
              </Link>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => decide("all")}
                className="rounded-full bg-navy-950 px-4 py-2 text-xs font-bold text-white"
              >
                Aceptar
              </button>
              <button
                type="button"
                onClick={() => decide("essential")}
                className="rounded-full border border-line px-4 py-2 text-xs font-bold text-navy-900"
              >
                Solo esenciales
              </button>
            </div>
          </div>
          <button
            type="button"
            aria-label="Cerrar aviso de cookies"
            onClick={() => decide("essential")}
            className="grid size-7 shrink-0 place-items-center rounded-full text-muted hover:bg-canvas"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
