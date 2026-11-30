import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  alternates: { canonical: "/terminos" },
  title: "Términos y condiciones",
  description: "Condiciones de compra y uso del sitio de Saludonnet.",
};

export default function TermsPage() {
  return (
    <LegalPage
      kicker="Legal"
      title="Términos y condiciones"
      intro="Condiciones que regulan el uso del sitio y la compra de productos de parafarmacia de libre acceso."
    >
      <h2>1. Identificación</h2>
      <p>
        El sitio es un proyecto de demostración. Los datos identificativos completos del vendedor no
        están disponibles en este entorno. Para consultas, escribe a{" "}
        <a href="mailto:saludonnet@saludonnet24.es">saludonnet@saludonnet24.es</a>.
      </p>

      <h2>2. Productos y disponibilidad</h2>
      <p>
        El catálogo distingue entre productos de parafarmacia de libre acceso y fichas informativas de
        productos sujetos a prescripción. Solo los primeros pueden añadirse a la cesta y comprarse
        online. La disponibilidad se muestra en cada presentación y puede cambiar.
      </p>
      <p>
        Las imágenes son ilustrativas. El embalaje real puede variar según el fabricante y el lote. La
        información de composición, formato y fabricante se basa en los datos disponibles y no sustituye
        el prospecto o la ficha técnica oficial.
      </p>

      <h2>3. Precios</h2>
      <p>
        Los precios se expresan en euros e incluyen el IVA aplicable. Los gastos de envío se calculan
        según el destino y se muestran antes de confirmar el pedido. Los descuentos se aplican sobre el
        subtotal y están sujetos a las condiciones del código correspondiente.
      </p>

      <h2>4. Proceso de compra</h2>
      <p>
        El pedido se formaliza al pulsar «Confirmar pedido». Antes de ese momento puedes revisar los
        productos, la dirección y el importe total. Una vez creado el pedido, recibirás un número de
        referencia y una confirmación por correo electrónico.
      </p>
      <p>
        Saludonnet puede rechazar o cancelar un pedido por falta de stock, errores manifiestos de
        precio o sospecha de fraude, informando al cliente y sin cargo alguno.
      </p>

      <h2>5. Pago</h2>
      <p>
        El método disponible inicialmente es el pago contra reembolso: abonas el importe al transportista
        en el momento de la entrega, en efectivo o con tarjeta según el repartidor. No se realiza ningún
        cargo por adelantado ni se solicitan datos de tarjeta en la web.
      </p>

      <h2>6. Envíos</h2>
      <p>
        Los plazos orientativos son de 24-48 h laborables en la Península, 48-72 h en Baleares y 3-5 días
        laborables en Canarias, Ceuta y Melilla. Los plazos se cuentan desde la confirmación y pueden
        verse afectados por incidencias del transportista o causas de fuerza mayor.
      </p>

      <h2>7. Devoluciones y desistimiento</h2>
      <p>
        Dispones de 14 días naturales desde la recepción para ejercer el derecho de desistimiento,
        conforme al artículo 102 del Real Decreto Legislativo 1/2007. El producto debe estar sin abrir y
        en su embalaje original. Consulta la <a href="/devoluciones">política de devoluciones</a> para el
        procedimiento y las excepciones.
      </p>

      <h2>8. Garantías</h2>
      <p>
        Los productos están amparados por la garantía legal de conformidad conforme a la normativa de
        consumo. Si detectas un defecto, contacta con nosotros con el número de pedido y una descripción
        del problema.
      </p>

      <h2>9. Responsabilidad</h2>
      <p>
        La información del sitio tiene carácter divulgativo y no sustituye la valoración de un
        profesional sanitario. El usuario es responsable de verificar la idoneidad de un producto y de
        consultar posibles contraindicaciones antes de utilizarlo.
      </p>

      <h2>10. Legislación y resolución de conflictos</h2>
      <p>
        Estas condiciones se rigen por la legislación española. Para la resolución de conflictos de
        consumo, el usuario puede acudir a los organismos de mediación o arbitraje competentes y a los
        juzgados y tribunales que correspondan.
      </p>
    </LegalPage>
  );
}
