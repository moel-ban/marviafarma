import Link from "next/link";

export function LegalPage({
  kicker,
  title,
  intro,
  updated = "27 de noviembre de 2026",
  children,
}: {
  kicker: string;
  title: string;
  intro: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <section className="border-b border-line bg-cream-100">
        <div className="container-shell py-10 lg:py-14">
          <nav aria-label="Migas de pan" className="text-xs font-semibold text-muted">
            <Link href="/" className="hover:text-navy-950">
              Inicio
            </Link>
            <span className="mx-2 text-line">/</span>
            <span className="text-navy-950">{title}</span>
          </nav>
          <div className="mt-5 max-w-3xl">
            <p className="section-kicker">{kicker}</p>
            <h1 className="display-heading mt-3 !text-[clamp(2rem,4.4vw,3.6rem)]">{title}</h1>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{intro}</p>
            <p className="mt-3 text-xs font-semibold text-muted">Última actualización: {updated}</p>
          </div>
        </div>
      </section>

      <div className="container-shell py-10 lg:py-14">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-[1.6rem] border border-line bg-white p-6 shadow-sm sm:p-9">
            <div className="prose-content">{children}</div>
          </div>
          <div className="mt-5 rounded-2xl bg-green-50 p-5 text-xs leading-6 text-green-700">
            Este sitio es un proyecto de demostración. Los datos identificativos de la empresa no están
            disponibles y no se afirman certificaciones, licencias ni autorizaciones sanitarias. Antes
            de operar comercialmente, sustituye estos textos por la información legal real de tu
            negocio y revísalos con asesoramiento profesional.
          </div>
        </div>
      </div>
    </div>
  );
}
