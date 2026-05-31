import React from "react";
import { Link } from "wouter";
import { ChevronRight, CheckCircle, XCircle, RotateCcw } from "lucide-react";

export function PoliticasDevolucion() {
  const accepts = [
    "Productos con defecto de fábrica dentro del período de garantía",
    "Artículos en su embalaje original sin uso, con etiquetas y accesorios completos",
    "Compras realizadas en los últimos 30 días corridos con comprobante de pago",
    "Productos incorrectamente despachados por error de GAMAN",
    "Equipos dañados durante el transporte (notificar al momento de la recepción)",
  ];
  const notAccepts = [
    "Productos usados, dañados por mal uso o sin embalaje original",
    "Artículos sin comprobante de compra",
    "Productos fuera del plazo de 30 días desde la compra",
    "Herramientas con modificaciones o reparaciones no autorizadas",
    "Artículos de consumo (discos de corte, brocas, EPP descartable, etc.)",
    "Productos personalizados o fabricados a medida del cliente",
  ];

  return (
    <div>
      <div style={{ backgroundColor: "#0C0D0D" }} className="py-10 px-4">
        <div className="container mx-auto">
          <p className="text-[#BC1410] text-xs font-bold uppercase tracking-widest mb-1">Atención al Cliente</p>
          <h1 className="gaman-heading text-5xl md:text-6xl text-white">Políticas de Devolución</h1>
          <nav className="flex items-center gap-2 text-white/50 text-sm mt-2">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <ChevronRight size={14} />
            <span className="text-white">Políticas de Devolución</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-3xl">

        {/* Intro */}
        <div className="bg-[#f7f7f7] border-l-4 border-[#BC1410] p-5 mb-10 rounded-r">
          <p className="text-sm font-semibold text-[#0C0D0D] mb-1">Nuestro compromiso</p>
          <p className="text-sm text-foreground/70">
            En GAMAN queremos que tu experiencia de compra sea satisfactoria. Si por algún motivo necesitás devolver un producto, 
            seguí los pasos indicados y te asistimos en el proceso.
          </p>
        </div>

        {/* Plazo */}
        <div className="bg-[#BC1410] text-white rounded p-5 mb-10 text-center">
          <RotateCcw size={28} className="mx-auto mb-2" />
          <p className="gaman-heading text-3xl">30 días para cambios y devoluciones</p>
          <p className="text-white/80 text-sm mt-1">Contados desde la fecha de compra, con comprobante</p>
        </div>

        {/* Accepts / Not accepts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div>
            <h2 className="gaman-heading text-2xl text-[#0C0D0D] mb-4">Aceptamos devolución cuando:</h2>
            <ul className="space-y-3">
              {accepts.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground/80">
                  <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="gaman-heading text-2xl text-[#0C0D0D] mb-4">No aplica devolución en:</h2>
            <ul className="space-y-3">
              {notAccepts.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground/80">
                  <XCircle size={16} className="text-[#BC1410] shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Process steps */}
        <h2 className="gaman-heading text-3xl text-[#0C0D0D] mb-5">¿Cómo iniciar una devolución?</h2>
        <div className="space-y-4 mb-10">
          {[
            { step: "1", title: "Contactanos", desc: "Comunicate con nosotros por WhatsApp, email o en sucursal indicando el motivo de la devolución y el número de comprobante." },
            { step: "2", title: "Evaluación", desc: "Nuestro equipo evaluará el caso dentro de las 48 horas hábiles y te informará si aplica la devolución." },
            { step: "3", title: "Devolución del producto", desc: "Traé el producto a cualquiera de nuestras sucursales, en su embalaje original y con todos sus accesorios." },
            { step: "4", title: "Resolución", desc: "Una vez verificado el producto, procesamos el cambio, nota de crédito o reintegro según corresponda en un plazo de hasta 10 días hábiles." },
          ].map(({ step, title, desc }) => (
            <div key={step} className="flex gap-4 items-start">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 gaman-heading text-lg text-white"
                style={{ backgroundColor: "#BC1410" }}
              >
                {step}
              </div>
              <div>
                <p className="font-bold text-sm text-[#0C0D0D]">{title}</p>
                <p className="text-sm text-foreground/70">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-wrap gap-3">
          <Link href="/contacto"
            className="px-6 py-2.5 font-bold text-white rounded text-sm transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#BC1410" }}>
            Iniciar una devolución
          </Link>
          <Link href="/faq"
            className="px-6 py-2.5 font-bold text-[#BC1410] rounded text-sm border-2 border-[#BC1410] hover:bg-[#BC1410] hover:text-white transition-colors">
            Ver preguntas frecuentes
          </Link>
        </div>
      </div>
    </div>
  );
}
