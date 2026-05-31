import React from "react";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="gaman-heading text-2xl text-[#0C0D0D] mb-3 pb-2 border-b-2 border-[#BC1410]">{title}</h2>
      <div className="text-sm text-foreground/80 leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export function Terminos() {
  return (
    <div>
      <div style={{ backgroundColor: "#0C0D0D" }} className="py-10 px-4">
        <div className="container mx-auto">
          <p className="text-[#BC1410] text-xs font-bold uppercase tracking-widest mb-1">Legal</p>
          <h1 className="gaman-heading text-5xl md:text-6xl text-white">Términos y Condiciones</h1>
          <nav className="flex items-center gap-2 text-white/50 text-sm mt-2">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <ChevronRight size={14} />
            <span className="text-white">Términos y Condiciones</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <p className="text-xs text-foreground/50 mb-8">Última actualización: mayo de 2026</p>

        <LegalSection title="1. Aceptación de los Términos">
          <p>Al acceder y utilizar el sitio web de GAMAN Ferretería y Corralón (en adelante "el Sitio"), usted acepta quedar obligado por los presentes Términos y Condiciones de uso. Si no está de acuerdo con alguna parte de estos términos, le solicitamos que no utilice el Sitio.</p>
          <p>GAMAN Ferretería y Corralón se reserva el derecho de modificar estos términos en cualquier momento. Las modificaciones entrarán en vigor desde su publicación en el Sitio.</p>
        </LegalSection>

        <LegalSection title="2. Uso del Sitio">
          <p>El Sitio está destinado exclusivamente a mayores de 18 años con capacidad legal para contratar. Al utilizar el Sitio, usted declara ser mayor de edad y tener plena capacidad jurídica.</p>
          <p>Queda prohibido el uso del Sitio para fines ilícitos, la reproducción no autorizada de contenidos, y cualquier acción que pudiera dañar, deshabilitar o deteriorar el Sitio o sus servicios.</p>
        </LegalSection>

        <LegalSection title="3. Información de Productos y Precios">
          <p>GAMAN se esfuerza por mantener la información de productos y precios actualizada. Sin embargo, los precios pueden variar sin previo aviso. Los precios publicados en el Sitio son en pesos argentinos (ARS) e incluyen IVA salvo indicación en contrario.</p>
          <p>En caso de error en el precio publicado, GAMAN se reserva el derecho de cancelar el pedido afectado, notificando al cliente con la mayor brevedad posible.</p>
          <p>Las imágenes de productos son ilustrativas. El producto real puede diferir levemente en apariencia.</p>
        </LegalSection>

        <LegalSection title="4. Proceso de Compra y Contrato">
          <p>La compra se perfecciona cuando GAMAN confirma el pedido mediante correo electrónico o comunicación directa. La simple solicitud de compra no implica la aceptación del pedido por parte de GAMAN.</p>
          <p>GAMAN podrá rechazar pedidos por falta de stock, errores en la información del producto, o cualquier otra causa razonable, notificando al cliente en tiempo oportuno.</p>
        </LegalSection>

        <LegalSection title="5. Formas de Pago">
          <p>GAMAN acepta los siguientes medios de pago: efectivo, tarjetas de débito y crédito habilitadas, transferencia bancaria y plataformas de pago electrónico. Las promociones bancarias (cuotas sin interés) aplican según las condiciones vigentes de cada entidad bancaria.</p>
          <p>GAMAN no almacena datos de tarjetas de crédito. Las transacciones son procesadas por plataformas seguras certificadas.</p>
        </LegalSection>

        <LegalSection title="6. Envíos y Entregas">
          <p>Los envíos se realizan dentro de la ciudad de Neuquén y localidades del Alto Valle. Los tiempos de entrega son estimativos y pueden variar según disponibilidad de stock y condiciones operativas. GAMAN no se responsabiliza por demoras causadas por terceros o situaciones de fuerza mayor.</p>
        </LegalSection>

        <LegalSection title="7. Propiedad Intelectual">
          <p>Todo el contenido del Sitio (textos, imágenes, logotipos, diseño, código) es propiedad de GAMAN Ferretería y Corralón o de sus respectivos titulares, y está protegido por las leyes de propiedad intelectual vigentes en Argentina. Queda expresamente prohibida su reproducción total o parcial sin autorización escrita.</p>
        </LegalSection>

        <LegalSection title="8. Limitación de Responsabilidad">
          <p>GAMAN no será responsable por daños indirectos, incidentales o consecuentes derivados del uso o imposibilidad de uso del Sitio. La responsabilidad total de GAMAN, en ningún caso, excederá el monto pagado por el usuario en la transacción que origina el reclamo.</p>
        </LegalSection>

        <LegalSection title="9. Ley Aplicable y Jurisdicción">
          <p>Los presentes Términos se rigen por las leyes de la República Argentina. Para cualquier controversia, las partes se someten a la jurisdicción de los Tribunales Ordinarios de la ciudad de Neuquén, con renuncia expresa a cualquier otro fuero.</p>
        </LegalSection>

        <LegalSection title="10. Contacto">
          <p>Para consultas sobre estos Términos y Condiciones, puede contactarnos en: <a href="mailto:ventas@gamanferreteria.com.ar" className="text-[#BC1410] hover:underline">ventas@gamanferreteria.com.ar</a> o en nuestras sucursales en Neuquén Capital y Plottier.</p>
        </LegalSection>
      </div>
    </div>
  );
}
