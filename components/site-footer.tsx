import Link from "next/link";
import { Mail, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/logo";

type CategoryLink = { name: string; slug: string };

export function SiteFooter({
  categories,
  email,
  description,
  legal,
}: {
  categories: CategoryLink[];
  email: string;
  description: string;
  legal: string;
}) {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-shell py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">{description}</p>
            <a
              href={`mailto:${email}`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-100 hover:text-white"
            >
              <Mail className="size-4" aria-hidden />
              {email}
            </a>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-[0.7rem] font-semibold text-white/70">
              <ShieldCheck className="size-3.5 text-green-500" aria-hidden />
              Pago contra reembolso · Sin tarjeta
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-100/80">
              Parafarmacia
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <Link className="transition-colors hover:text-white" href="/parafarmacia">
                  Todos los productos
                </Link>
              </li>
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    className="transition-colors hover:text-white"
                    href={`/parafarmacia/${category.slug}`}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link className="transition-colors hover:text-white" href="/consejos">
                  Guías de salud
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-100/80">
              Atención al cliente
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {[
                ["Centro de ayuda", "/ayuda"],
                ["Quiénes somos", "/quienes-somos"],
                ["Envíos", "/envios"],
                ["Devoluciones", "/devoluciones"],
                ["Contacto", "/contacto"],
                ["Política de cookies", "/cookies"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link className="transition-colors hover:text-white" href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-100/80">Legal</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {[
                ["Aviso legal", "/aviso-legal"],
                ["Política de privacidad", "/privacidad"],
                ["Términos y condiciones", "/terminos"],
                ["Accesibilidad", "/accesibilidad"],
                ["Información responsable", "/informacion-responsable"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link className="transition-colors hover:text-white" href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-xs leading-6 text-white/55">
          {legal}
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Meravia Farma. Todos los derechos reservados.</p>
          <p className="flex flex-wrap gap-4">
            <Link className="hover:text-white" href="/terminos">
              Condiciones
            </Link>
            <Link className="hover:text-white" href="/privacidad">
              Privacidad
            </Link>
            <Link className="hover:text-white" href="/admin/login">
              Acceso · Admin MF
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
