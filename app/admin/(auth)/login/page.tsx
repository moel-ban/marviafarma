import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { getAdminSession } from "@/lib/auth-guard";
import { LoginForm } from "@/components/admin/login-form";
import { Logo } from "@/components/logo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Acceso · Admin Meravia Farma",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<{ next?: string }>;

export default async function AdminLoginPage({ searchParams }: { searchParams: SearchParams }) {
  const session = await getAdminSession();
  if (session) redirect("/admin");
  const { next } = await searchParams;

  return (
    <div className="grid min-h-screen bg-canvas lg:grid-cols-[1.05fr_0.95fr]">
      <div className="relative hidden overflow-hidden bg-navy-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="subtle-grid absolute inset-0 opacity-60" aria-hidden />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-widest text-green-500">
            <ShieldCheck className="size-3.5" aria-hidden />
            Acceso · Admin MF
          </span>
          <h1 className="mt-10 max-w-md text-4xl font-extrabold leading-[1.05] tracking-[-0.05em]">
            Panel de gestión de Meravia Farma.
          </h1>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
            Gestiona catálogo, pedidos, contenido y configuración de la tienda desde un único lugar.
            El acceso está restringido a cuentas autorizadas.
          </p>
        </div>
        <div className="relative grid gap-3 sm:grid-cols-2">
          {[
            ["Catálogo", "Productos, variantes y stock"],
            ["Pedidos", "Estados, historial y pagos"],
            ["Contenido", "Blog, categorías y medios"],
            ["Configuración", "Envíos, pagos y SEO"],
          ].map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-bold">{title}</p>
              <p className="mt-1 text-xs leading-5 text-white/50">{text}</p>
            </div>
          ))}
        </div>
        <p className="relative text-[0.7rem] text-white/35">
          Entorno de demostración. Cambia las credenciales antes de publicar.
        </p>
      </div>

      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <div className="rounded-[1.8rem] border border-line bg-white p-6 shadow-sm sm:p-8">
            <Logo />
            <h2 className="mt-7 text-2xl font-extrabold tracking-[-0.04em] text-navy-950">
              Iniciar sesión
            </h2>
            <p className="mt-1.5 text-sm leading-6 text-muted">
              Introduce tus credenciales de administración para continuar.
            </p>
            <LoginForm next={next ?? "/admin"} />
          </div>
          <p className="mt-5 text-center text-[0.7rem] leading-5 text-muted">
            Las credenciales de demostración están en el archivo README. No las uses en producción.
          </p>
        </div>
      </div>
    </div>
  );
}
