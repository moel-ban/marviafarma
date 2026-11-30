import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, BookOpen, Mail, ShieldCheck, Users } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/quienes-somos" },
  title: "Quiénes somos",
  description:
    "Información sobre el equipo editorial de Saludonnet, nuestra misión y los criterios con los que elaboramos nuestros contenidos.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-line bg-cream-100">
        <div className="container-shell py-10 lg:py-14">
          <nav aria-label="Migas de pan" className="text-xs font-semibold text-muted">
            <Link href="/" className="hover:text-navy-950">
              Inicio
            </Link>
            <span className="mx-2 text-line">/</span>
            <span className="text-navy-950">Quiénes somos</span>
          </nav>
          <div className="mt-5 max-w-3xl">
            <p className="section-kicker">Nuestra misión</p>
            <h1 className="display-heading mt-3 !text-[clamp(2.1rem,4.6vw,3.9rem)]">
              Información clara, sin promesas engañosas.
            </h1>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              Saludonnet nació con el objetivo de ofrecer un catálogo de parafarmacia transparente y
              bien organizado. Mostramos información clara sobre composición, presentaciones, principio
              activo y disponibilidad, sin publicidad encubierta ni información engañosa.
            </p>
          </div>
        </div>
      </section>

      <div className="container-shell py-10 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <div className="space-y-8">
            <section className="rounded-[1.6rem] border border-line bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">Qué hacemos</h2>
              <div className="prose-content mt-3">
                <p>
                  Organizamos un catálogo de productos de parafarmacia por categoría, principio activo,
                  concentración y formato. Cada ficha reúne los datos disponibles para que puedas
                  consultar la información antes de decidir.
                </p>
                <p>
                  Toda la información publicada en el catálogo y en las guías de salud tiene carácter
                  informativo y no sustituye la valoración de un profesional sanitario. No vendemos
                  medicamentos sujetos a prescripción: esas fichas se mantienen únicamente como
                  información.
                </p>
              </div>
            </section>

            <section className="rounded-[1.6rem] border border-line bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">
                Equipo editorial
              </h2>
              <div className="prose-content mt-3">
                <p>
                   Los contenidos de Saludonnet pasan por un proceso editorial de revisión y se contrastan,
                   cuando corresponde, con fuentes oficiales y documentación pública. No presentamos a
                   nuestro equipo como personal sanitario ni atribuimos credenciales que no estén verificadas.
                </p>
                <p>
                   Cada guía indica su fecha de publicación y actualización cuando esos datos están
                   disponibles. Cuando la evidencia no permite una conclusión clara, lo indicamos y
                   evitamos afirmaciones absolutas.
                </p>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                   [BookOpen, "Fuentes oficiales", "AEMPS, EMA y documentación pública de referencia."],
                   [BadgeCheck, "Revisión editorial", "Proceso editorial transparente y actualizable."],
                  [ShieldCheck, "Sin promesas", "Sin curas milagro ni afirmaciones absolutas."],
                ].map(([Icon, title, text]) => {
                  const Component = Icon as typeof BookOpen;
                  return (
                    <div key={String(title)} className="rounded-xl bg-canvas p-4">
                      <Component className="size-5 text-green-700" aria-hidden />
                      <p className="mt-2 text-xs font-bold text-navy-950">{String(title)}</p>
                      <p className="mt-1 text-[0.7rem] leading-5 text-muted">{String(text)}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="rounded-[1.6rem] border border-line bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-navy-950">
                Criterios de publicación
              </h2>
              <ul className="prose-content mt-3">
                <li>Diferenciar claramente información de publicidad y de recomendación sanitaria.</li>
                <li>Indicar fabricante, composición y formato cuando estén disponibles.</li>
                <li>No afirmar que un producto cura, previene o sustituye un tratamiento médico.</li>
                <li>Señalar las limitaciones de la venta online de productos regulados.</li>
                <li>Corregir cualquier error detectado y actualizar la fecha de revisión.</li>
              </ul>
            </section>
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl bg-navy-950 p-6 text-white">
              <Users className="size-6 text-green-500" aria-hidden />
              <p className="mt-3 text-sm font-bold">Proyecto de demostración</p>
              <p className="mt-2 text-xs leading-6 text-white/60">
                Este sitio es una reconstrucción técnica con fines de demostración. La identidad
                empresarial, el NIF y las certificaciones no están disponibles y no se afirman en
                ninguna página.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <Mail className="size-5 text-green-700" aria-hidden />
              <p className="mt-3 text-sm font-bold text-navy-950">Contacto editorial</p>
              <p className="mt-1.5 text-xs leading-6 text-muted">
                ¿Has detectado un error o quieres proponer una corrección?
              </p>
              <a
                href="mailto:saludonnet@saludonnet24.es"
                className="mt-3 inline-flex text-xs font-bold text-green-700 underline underline-offset-2"
              >
                saludonnet@saludonnet24.es
              </a>
            </div>
            <div className="rounded-2xl bg-green-50 p-6 text-green-700">
              <p className="text-sm font-bold">Información responsable</p>
              <p className="mt-2 text-xs leading-6">
                Consulta las limitaciones y advertencias sobre productos regulados.
              </p>
              <Link
                href="/informacion-responsable"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold"
              >
                Leer más
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
