import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  alternates: { canonical: "/privacidad" },
  title: "Política de privacidad",
  description:
    "Información sobre el tratamiento de datos personales en Saludonnet conforme al RGPD y la LOPDGDD.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      kicker="Legal"
      title="Política de privacidad"
      intro="Información sobre qué datos tratamos, con qué finalidad, durante cuánto tiempo y cómo puedes ejercer tus derechos."
    >
      <h2>1. Responsable del tratamiento</h2>
      <p>
        El responsable del tratamiento es el titular del sitio. En este entorno de demostración no se
        dispone de los datos identificativos completos. Para cualquier cuestión relacionada con
        privacidad, contacta en <a href="mailto:saludonnet@saludonnet24.es">saludonnet@saludonnet24.es</a>.
      </p>

      <h2>2. Datos que tratamos</h2>
      <ul>
        <li>Datos de identificación y contacto: nombre, apellidos, correo electrónico y teléfono.</li>
        <li>Dirección de entrega y notas necesarias para gestionar el pedido.</li>
        <li>Datos del pedido: productos, importes, estado y método de pago seleccionado.</li>
        <li>Mensajes enviados a través del formulario de contacto.</li>
        <li>Datos técnicos básicos de seguridad, como registros de acceso y dirección IP.</li>
      </ul>
      <p>
        No se solicitan ni almacenan datos completos de tarjetas bancarias. El método inicial es el pago
        contra reembolso.
      </p>

      <h2>3. Finalidades y bases jurídicas</h2>
      <ul>
        <li>
          Gestión del pedido y de la relación contractual: ejecución de un contrato (art. 6.1.b RGPD).
        </li>
        <li>
          Atención de consultas y comunicaciones: interés legítimo en atender al usuario o consentimiento
          cuando sea necesario (art. 6.1.f y 6.1.a RGPD).
        </li>
        <li>
          Envío de comunicaciones comerciales: consentimiento del interesado, revocable en cualquier
          momento (art. 6.1.a RGPD).
        </li>
        <li>
          Cumplimiento de obligaciones legales, contables y fiscales: obligación legal (art. 6.1.c RGPD).
        </li>
        <li>
          Seguridad del sitio y prevención del fraude: interés legítimo (art. 6.1.f RGPD).
        </li>
      </ul>

      <h2>4. Conservación</h2>
      <p>
        Los datos se conservan mientras exista la relación contractual y, después, durante los plazos
        exigidos por la normativa aplicable. Los mensajes de contacto se conservan el tiempo necesario
        para atender la consulta y, en su caso, durante el plazo de prescripción de responsabilidades.
        Las suscripciones a la newsletter se mantienen hasta que solicites la baja.
      </p>

      <h2>5. Destinatarios</h2>
      <p>
        Los datos pueden comunicarse a proveedores que prestan servicios necesarios: transporte y
        entrega, alojamiento web, correo electrónico transaccional, almacenamiento de archivos y
        mantenimiento técnico. Estos proveedores actúan como encargados del tratamiento y deben ofrecer
        garantías adecuadas. No se ceden datos a terceros con fines comerciales.
      </p>

      <h2>6. Derechos</h2>
      <p>
        Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación del
        tratamiento y portabilidad escribiendo a{" "}
        <a href="mailto:saludonnet@saludonnet24.es">saludonnet@saludonnet24.es</a>. También puedes retirar el
        consentimiento para comunicaciones comerciales en cualquier momento. Si consideras que el
        tratamiento no se ajusta a la normativa, puedes presentar una reclamación ante la Agencia
        Española de Protección de Datos.
      </p>

      <h2>7. Seguridad</h2>
      <p>
        Se aplican medidas técnicas y organizativas razonables para proteger los datos frente a accesos
        no autorizados, pérdida o alteración. El sitio utiliza conexión cifrada y control de acceso al
        panel de administración.
      </p>

      <h2>8. Cookies</h2>
      <p>
        El sitio utiliza cookies técnicas necesarias para el funcionamiento de la cesta y la sesión de
        administración. Consulta la <a href="/cookies">política de cookies</a> para más información.
      </p>
    </LegalPage>
  );
}
