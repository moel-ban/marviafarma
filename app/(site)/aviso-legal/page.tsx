import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  alternates: { canonical: "/aviso-legal" },
  title: "Aviso legal",
  description: "Información legal sobre el titular y el uso del sitio web de Saludonnet.",
};

export default function LegalNoticePage() {
  return (
    <LegalPage
      kicker="Legal"
      title="Aviso legal"
      intro="Información sobre el titular del sitio, las condiciones de uso y la responsabilidad sobre los contenidos publicados."
    >
      <h2>1. Titular del sitio</h2>
      <p>
        Este sitio web es una reconstrucción técnica con fines de demostración. El nombre comercial
        utilizado es «Saludonnet». Los datos identificativos completos del titular (denominación
        social, NIF/CIF, domicilio social y registro) no están disponibles en este entorno y no se
        inventan en ninguna página.
      </p>
      <p>
        Para cualquier consulta relacionada con el sitio puedes escribir a{" "}
        <a href="mailto:saludonnet@saludonnet24.es">saludonnet@saludonnet24.es</a>.
      </p>

      <h2>2. Objeto</h2>
      <p>
        El sitio ofrece información sobre productos de parafarmacia, guías divulgativas y, cuando
        procede, un flujo de compra para productos de libre acceso. La información publicada no
        constituye consejo médico, diagnóstico ni prescripción.
      </p>

      <h2>3. Condiciones de uso</h2>
      <p>
        El acceso al sitio atribuye la condición de usuario e implica la aceptación de este aviso legal.
        El usuario se compromete a utilizar el sitio de forma lícita, sin realizar actividades que
        puedan dañar el funcionamiento del servicio o los derechos de terceros.
      </p>

      <h2>4. Propiedad intelectual</h2>
      <p>
        Los textos, ilustraciones, elementos gráficos y el código de este sitio se han elaborado para
        este proyecto o se utilizan con finalidad demostrativa. No se reproducen imágenes, marcas ni
        contenidos de terceros sin autorización. Las marcas mencionadas pertenecen a sus respectivos
        titulares y se citan únicamente con finalidad informativa.
      </p>

      <h2>5. Responsabilidad</h2>
      <p>
        Se adoptan medidas razonables para mantener la información actualizada, pero no se garantiza la
        ausencia de errores. La disponibilidad, composición y condiciones de dispensación de cada
        producto deben verificarse con el fabricante y con un profesional sanitario. Saludonnet no
        será responsable de decisiones tomadas exclusivamente a partir de la información divulgativa del
        sitio.
      </p>

      <h2>6. Enlaces externos</h2>
      <p>
        El sitio puede incluir enlaces a organismos y fuentes de referencia como AEMPS o EMA. No se
        controla el contenido de esos sitios y no se asume responsabilidad por sus políticas o
        actualizaciones.
      </p>

      <h2>7. Legislación aplicable</h2>
      <p>
        Este aviso legal se interpreta conforme a la legislación española. Cualquier controversia se
        someterá a los juzgados y tribunales competentes conforme a la normativa de consumo aplicable.
      </p>
    </LegalPage>
  );
}
