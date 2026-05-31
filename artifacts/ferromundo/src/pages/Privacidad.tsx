import React, { useState } from "react";
import { Link } from "wouter";
import { ChevronRight, ChevronDown } from "lucide-react";

const sections = [
  {
    title: "1. Responsable del tratamiento de datos",
    content: `GAMAN Ferretería y Corralón, con domicilio en Av. Argentina 1230, Neuquén Capital, Argentina, es el responsable del tratamiento de los datos personales que usted nos proporciona. Para cualquier consulta relacionada con esta política, puede contactarnos en ventas@gamanferreteria.com.ar.`,
  },
  {
    title: "2. Datos que recopilamos",
    content: `Recopilamos los siguientes tipos de datos personales:\n\n• Datos de identificación: nombre y apellido, DNI/CUIL.\n• Datos de contacto: correo electrónico, número de teléfono, dirección postal.\n• Datos de transacción: historial de compras, métodos de pago utilizados (sin almacenar datos de tarjeta).\n• Datos de navegación: dirección IP, tipo de navegador, páginas visitadas, tiempo de permanencia (mediante cookies).\n• Datos proporcionados voluntariamente a través de formularios de contacto, postulaciones laborales, o solicitudes de presupuesto.`,
  },
  {
    title: "3. Finalidad del tratamiento",
    content: `Utilizamos sus datos personales para las siguientes finalidades:\n\n• Procesar y gestionar sus pedidos y consultas.\n• Enviar comunicaciones comerciales y promocionales (previo consentimiento).\n• Mejorar nuestros servicios y personalizar su experiencia en el Sitio.\n• Cumplir con obligaciones legales y contables.\n• Gestionar candidaturas laborales.\n• Prevenir el fraude y garantizar la seguridad de las transacciones.`,
  },
  {
    title: "4. Base legal para el tratamiento",
    content: `El tratamiento de sus datos se basa en: (a) la ejecución de un contrato cuando sus datos son necesarios para gestionar una compra; (b) el cumplimiento de obligaciones legales; (c) el consentimiento expreso que usted presta al completar formularios de contacto o suscripción; y (d) el interés legítimo de GAMAN para mejorar sus servicios.`,
  },
  {
    title: "5. Destinatarios de los datos",
    content: `GAMAN no vende, alquila ni cede sus datos personales a terceros, salvo:\n\n• Proveedores de servicios tecnológicos necesarios para operar el Sitio (hosting, plataformas de pago).\n• Empresas de logística y transporte para la entrega de pedidos.\n• Organismos públicos cuando lo exija la ley argentina.\n\nTodos los terceros están obligados a tratar sus datos conforme a esta política y a la Ley 25.326.`,
  },
  {
    title: "6. Conservación de datos",
    content: `Sus datos se conservarán durante el tiempo necesario para cumplir la finalidad para la que fueron recabados y para cumplir con las obligaciones legales. Los datos de clientes se conservan por un mínimo de 10 años por exigencias fiscales y contables argentinas.`,
  },
  {
    title: "7. Derechos del titular de los datos",
    content: `De conformidad con la Ley 25.326 de Protección de Datos Personales, usted tiene derecho a acceder, rectificar, actualizar y suprimir sus datos personales. Para ejercer estos derechos, consulte nuestra sección "Derechos de Acceso a Datos" o envíe una solicitud a ventas@gamanferreteria.com.ar.`,
  },
  {
    title: "8. Seguridad de los datos",
    content: `GAMAN implementa medidas técnicas y organizativas adecuadas para proteger sus datos personales contra accesos no autorizados, pérdida, destrucción o divulgación. Sin embargo, ningún sistema de transmisión o almacenamiento de datos es 100% seguro.`,
  },
  {
    title: "9. Cookies",
    content: `El Sitio utiliza cookies propias y de terceros para mejorar la experiencia de navegación, realizar análisis estadísticos y mostrar publicidad relevante. Puede configurar su navegador para rechazar cookies, aunque esto puede afectar la funcionalidad del Sitio.`,
  },
  {
    title: "10. Modificaciones a esta Política",
    content: `GAMAN se reserva el derecho de modificar esta Política de Privacidad en cualquier momento. Las modificaciones serán publicadas en esta página con indicación de la fecha de actualización. Le recomendamos revisar periódicamente esta sección.`,
  },
];

export function Privacidad() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div>
      <div style={{ backgroundColor: "#0C0D0D" }} className="py-10 px-4">
        <div className="container mx-auto">
          <p className="text-[#BC1410] text-xs font-bold uppercase tracking-widest mb-1">Legal</p>
          <h1 className="gaman-heading text-5xl md:text-6xl text-white">Políticas de Privacidad</h1>
          <nav className="flex items-center gap-2 text-white/50 text-sm mt-2">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <ChevronRight size={14} />
            <span className="text-white">Políticas de Privacidad</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="bg-[#f7f7f7] border-l-4 border-[#BC1410] p-5 mb-8 rounded-r text-sm text-foreground/70">
          En GAMAN respetamos y protegemos su privacidad. Esta política describe cómo recopilamos, usamos y protegemos 
          sus datos personales conforme a la <strong className="text-foreground">Ley 25.326 de Protección de Datos Personales</strong> de la República Argentina.
          <span className="block mt-1 text-xs text-foreground/50">Última actualización: mayo de 2026</span>
        </div>

        <div className="space-y-2">
          {sections.map((section, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="border border-border rounded overflow-hidden">
                <button
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left transition-colors"
                  style={{ backgroundColor: isOpen ? "#0C0D0D" : "white" }}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span
                    className="text-sm font-bold"
                    style={{ color: isOpen ? "white" : "#0C0D0D" }}
                  >
                    {section.title}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    style={{ color: isOpen ? "#BC1410" : "#A09B9B" }}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 py-4 bg-[#f7f7f7] border-t border-border">
                    <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">{section.content}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/derechos-datos"
            className="px-6 py-2.5 font-bold text-white rounded text-sm transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#BC1410" }}>
            Ejercer mis derechos
          </Link>
          <Link href="/contacto"
            className="px-6 py-2.5 font-bold text-[#0C0D0D] rounded text-sm border-2 border-[#0C0D0D] hover:bg-[#0C0D0D] hover:text-white transition-colors">
            Contactar al DPO
          </Link>
        </div>
      </div>
    </div>
  );
}
