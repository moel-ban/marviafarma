import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  alternates: { canonical: "/informacion-responsable" },
  title: "Información responsable",
  description:
    "Información sobre el uso responsable de productos de parafarmacia y los límites de la venta online de medicamentos.",
};

export default function ResponsibleInfoPage() {
  return (
    <LegalPage
      kicker="Información responsable"
      title="Información responsable"
      intro="Cómo tratamos la información sobre productos de salud y qué límites aplicamos en la venta online."
    >
      <h2>1. Finalidad informativa</h2>
      <p>
        Las fichas de producto y las guías de salud tienen finalidad divulgativa. No constituyen
        diagnóstico, consejo médico ni prescripción. No sustituyen la valoración de un médico,
        farmacéutico u otro profesional sanitario.
      </p>

      <h2>2. Productos sujetos a prescripción</h2>
      <p>
        Los productos que contienen principios activos sujetos a prescripción se muestran únicamente con
        finalidad informativa. No se habilitan para la venta online ni se incluyen en el proceso de pago.
        La dispensación de medicamentos sujetos a receta debe realizarse conforme a la normativa
        aplicable y con la intervención de un profesional autorizado.
      </p>

      <h2>3. Productos de libre acceso</h2>
      <p>
        Los productos de parafarmacia de libre acceso pueden adquirirse a través de la tienda. Aun así,
        recomendamos leer la información de composición y consultar al farmacéutico si tienes dudas,
        alergias, estás embarazada o en periodo de lactancia, o tomas otros medicamentos.
      </p>

      <h2>4. Fuentes de referencia</h2>
      <p>
         Para contrastar información puedes consultar fuentes oficiales como la{" "}
         <a href="https://www.aemps.gob.es/" target="_blank" rel="noreferrer noopener">
           Agencia Española de Medicamentos y Productos Sanitarios (AEMPS)
         </a>{" "}
         y la{" "}
         <a href="https://www.ema.europa.eu/en" target="_blank" rel="noreferrer noopener">
           Agencia Europea de Medicamentos (EMA)
         </a>
         , además de documentación científica y fichas técnicas disponibles. Las menciones a estas
         instituciones no implican patrocinio ni certificación del sitio.
      </p>

      <h2>5. Señales de alerta</h2>
      <p>
        No utilices productos sin supervisión si presentas dolor torácico, dificultad respiratoria,
        pérdida de visión, una erección prolongada y dolorosa u otros síntomas graves. En esos casos,
        busca atención médica urgente.
      </p>

      <h2>6. Compra segura y discreta</h2>
      <p>
        El sitio no solicita datos de tarjeta para el pago contra reembolso. Los pedidos se preparan de
        forma discreta. Si detectas cualquier uso fraudulento del nombre de Saludonnet, escríbenos a{" "}
        <a href="mailto:saludonnet@saludonnet24.es">saludonnet@saludonnet24.es</a>.
      </p>
    </LegalPage>
  );
}
