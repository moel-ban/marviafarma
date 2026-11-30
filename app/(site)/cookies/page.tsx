import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  alternates: { canonical: "/cookies" },
  title: "Política de cookies",
  description: "Información sobre las cookies utilizadas en Saludonnet y cómo gestionarlas.",
};

export default function CookiesPage() {
  return (
    <LegalPage
      kicker="Legal"
      title="Política de cookies"
      intro="Qué cookies utiliza el sitio, para qué sirven y cómo puedes gestionar tus preferencias."
    >
      <h2>1. Qué son las cookies</h2>
      <p>
        Las cookies son pequeños archivos que se almacenan en tu dispositivo al navegar. Permiten
        recordar información técnica, mantener la cesta de la compra o mejorar la seguridad del sitio.
      </p>

      <h2>2. Cookies que utilizamos</h2>
      <ul>
        <li>
          <strong>Técnicas o necesarias:</strong> mantienen la sesión, el contenido de la cesta y la
          seguridad del acceso al panel de administración. Son imprescindibles para el funcionamiento del
          sitio.
        </li>
        <li>
          <strong>Preferencias:</strong> recuerdan tu decisión sobre el aviso de cookies para no
          mostrarlo en cada visita.
        </li>
        <li>
          <strong>Analíticas:</strong> no se activan en la configuración actual. Si se incorporan en el
          futuro, se mostrará el detalle y se solicitará consentimiento previo.
        </li>
      </ul>

      <h2>3. Cookies de terceros</h2>
      <p>
        La configuración actual no incorpora cookies publicitarias ni de seguimiento de terceros. Los
        servicios técnicos utilizados para alojamiento o correo electrónico pueden establecer cookies
        estrictamente necesarias para su funcionamiento.
      </p>

      <h2>4. Conservación</h2>
      <p>
        La cookie de cesta se conserva hasta 30 días desde la última actividad. La cookie de sesión de
        administración caduca al cerrar la sesión o conforme a su plazo de seguridad. La preferencia de
        cookies se conserva hasta que la modifiques.
      </p>

      <h2>5. Cómo gestionar las cookies</h2>
      <p>
        Puedes aceptar o rechazar las cookies no esenciales desde el aviso que aparece en el sitio.
        También puedes eliminar o bloquear cookies desde la configuración de tu navegador. Ten en cuenta
        que bloquear las cookies técnicas puede impedir el funcionamiento de la cesta y del proceso de
        compra.
      </p>

      <h2>6. Actualizaciones</h2>
      <p>
        Esta política puede actualizarse si cambian las cookies utilizadas o la normativa aplicable. La
        fecha de la última revisión se muestra al inicio de la página.
      </p>
    </LegalPage>
  );
}
