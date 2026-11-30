import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  alternates: { canonical: "/accesibilidad" },
  title: "Accesibilidad",
  description: "Compromiso de accesibilidad del sitio de Saludonnet.",
};

export default function AccessibilityPage() {
  return (
    <LegalPage
      kicker="Legal"
      title="Accesibilidad"
      intro="Medidas adoptadas para que el sitio pueda utilizarse con teclado, lectores de pantalla y diferentes tamaños de pantalla."
    >
      <h2>1. Compromiso</h2>
      <p>
        El sitio se ha construido siguiendo principios de diseño accesible: estructura semántica,
        etiquetas de formulario, foco visible, contraste suficiente y navegación con teclado. El objetivo
        es acercarse a las pautas WCAG 2.2 nivel AA en los flujos principales.
      </p>

      <h2>2. Medidas implementadas</h2>
      <ul>
        <li>Enlace «Saltar al contenido» al inicio de cada página.</li>
        <li>Encabezados jerárquicos y regiones semánticas identificables.</li>
        <li>Etiquetas asociadas a los campos de formulario y mensajes de error textuales.</li>
        <li>Indicadores de foco visibles y controles operables con teclado.</li>
        <li>Textos alternativos en imágenes informativas y decorativas marcadas como tales.</li>
        <li>Diseño responsive con áreas táctiles adecuadas.</li>
        <li>Respeto a la preferencia de movimiento reducido.</li>
      </ul>

      <h2>3. Limitaciones conocidas</h2>
      <p>
        Algunos contenidos de terceros enlazados, como fichas oficiales de organismos reguladores, no
        están bajo nuestro control. Las tablas comparativas pueden requerir desplazamiento horizontal en
        pantallas muy pequeñas.
      </p>

      <h2>4. Contacto</h2>
      <p>
        Si encuentras una barrera de accesibilidad, escríbenos a{" "}
        <a href="mailto:saludonnet@saludonnet24.es">saludonnet@saludonnet24.es</a> indicando la página y el
        problema. Intentaremos ofrecer una alternativa y corregirlo.
      </p>
    </LegalPage>
  );
}
