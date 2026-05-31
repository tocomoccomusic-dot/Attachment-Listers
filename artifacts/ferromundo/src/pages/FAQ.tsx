import React, { useState } from "react";
import { Link } from "wouter";
import { ChevronRight, ChevronDown, HelpCircle, ShoppingCart, Truck, CreditCard, RotateCcw, Wrench } from "lucide-react";
import { faqItems } from "@/data/mockData";

const steps = [
  { icon: ShoppingCart, title: "1. Elegí tus productos", desc: "Navegá nuestro catálogo y seleccioná lo que necesitás." },
  { icon: CreditCard, title: "2. Elegí tu forma de pago", desc: "Efectivo, tarjeta, transferencia o cuotas con bancos adheridos." },
  { icon: Truck, title: "3. Retirá o recibí", desc: "Retirá en sucursal o coordinamos entrega en el Alto Valle." },
];

const faqGroups = [
  {
    label: "Compras y Pagos",
    icon: CreditCard,
    items: faqItems.slice(0, 4),
  },
  {
    label: "Envíos y Retiros",
    icon: Truck,
    items: faqItems.slice(4, 7),
  },
  {
    label: "Garantías y Devoluciones",
    icon: RotateCcw,
    items: faqItems.slice(7, 10),
  },
];

export function FAQ() {
  const [openItem, setOpenItem] = useState<number | null>(null);

  return (
    <div>
      {/* Header */}
      <div style={{ backgroundColor: "#0C0D0D" }} className="py-10 px-4">
        <div className="container mx-auto">
          <p className="text-[#BC1410] text-xs font-bold uppercase tracking-widest mb-1">Ayuda</p>
          <h1 className="gaman-heading text-5xl md:text-6xl text-white">Preguntas Frecuentes</h1>
          <nav className="flex items-center gap-2 text-white/50 text-sm mt-2">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <ChevronRight size={14} />
            <span className="text-white">FAQ</span>
          </nav>
        </div>
      </div>

      {/* How to buy steps */}
      <section style={{ backgroundColor: "#BC1410" }} className="py-10 px-4">
        <div className="container mx-auto">
          <h2 className="gaman-heading text-3xl text-white text-center mb-8">¿Cómo comprar en GAMAN?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex flex-col items-center text-center gap-3 text-white">
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
                  <Icon size={24} />
                </div>
                <h3 className="font-bold text-base">{title}</h3>
                <p className="text-white/80 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ accordion */}
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        {faqGroups.map(({ label, icon: GroupIcon, items }) => (
          <div key={label} className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <GroupIcon size={18} className="text-[#BC1410]" />
              <h2 className="gaman-heading text-2xl text-[#0C0D0D]">{label}</h2>
            </div>
            <div className="space-y-2">
              {items.map((item, idx) => {
                const globalIdx = faqItems.indexOf(item);
                const isOpen = openItem === globalIdx;
                return (
                  <div key={globalIdx} className="border border-border rounded overflow-hidden">
                    <button
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left transition-colors"
                      style={{ backgroundColor: isOpen ? "#BC1410" : "white" }}
                      onClick={() => setOpenItem(isOpen ? null : globalIdx)}
                    >
                      <div className="flex items-start gap-3">
                        <HelpCircle
                          size={16}
                          className="shrink-0 mt-0.5"
                          style={{ color: isOpen ? "rgba(255,255,255,0.7)" : "#BC1410" }}
                        />
                        <span
                          className="text-sm font-semibold"
                          style={{ color: isOpen ? "white" : "#0C0D0D" }}
                        >
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        size={16}
                        className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                        style={{ color: isOpen ? "white" : "#BC1410" }}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 py-4 bg-[#f7f7f7] border-t border-border">
                        <p className="text-sm text-foreground/80 leading-relaxed">{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Still need help? */}
        <div
          className="rounded p-6 text-center mt-8"
          style={{ backgroundColor: "#0C0D0D" }}
        >
          <p className="gaman-heading text-3xl text-white mb-2">¿No encontraste tu respuesta?</p>
          <p className="text-white/60 text-sm mb-5">Contactanos y te ayudamos a resolver tu consulta.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/contacto"
              className="px-6 py-2.5 font-bold text-white rounded text-sm transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#BC1410" }}
            >
              Enviar consulta
            </Link>
            <a
              href="https://wa.me/5492994470000"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 font-bold text-white rounded text-sm transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#25D366" }}
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
