import React, { useState } from "react";
import { Link } from "wouter";
import { ChevronRight, AlertTriangle, CheckCircle, Send, FileText } from "lucide-react";

export function Arrepentimiento() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    nombre: "", email: "", telefono: "", dni: "",
    nroCompra: "", fecha: "", producto: "", motivo: "",
  });

  return (
    <div>
      <div style={{ backgroundColor: "#0C0D0D" }} className="py-10 px-4">
        <div className="container mx-auto">
          <p className="text-[#BC1410] text-xs font-bold uppercase tracking-widest mb-1">Atención al Cliente</p>
          <h1 className="gaman-heading text-5xl md:text-6xl text-white">Botón de Arrepentimiento</h1>
          <nav className="flex items-center gap-2 text-white/50 text-sm mt-2">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <ChevronRight size={14} />
            <span className="text-white">Botón de Arrepentimiento</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-3xl">

        {/* Legal notice */}
        <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded p-5 mb-8">
          <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-bold text-amber-800 mb-1">Marco Legal — Resolución 424/2020 de la Secretaría de Comercio Interior</p>
            <p className="text-amber-700">
              Conforme a la normativa vigente en Argentina, el consumidor tiene derecho a revocar la aceptación 
              durante el plazo de <strong>10 (diez) días corridos</strong> contados desde la celebración del contrato o 
              desde la entrega del bien, lo que ocurra después. Este derecho aplica a compras realizadas por 
              medios electrónicos, telefónicos o a distancia.
            </p>
          </div>
        </div>

        <h2 className="gaman-heading text-3xl text-[#0C0D0D] mb-2">Revocación de Compra</h2>
        <p className="text-sm text-foreground/60 mb-8">
          Si realizaste una compra online o telefónica y deseás ejercer tu derecho de arrepentimiento 
          dentro de los 10 días corridos, completá el formulario a continuación.
          <br /><span className="text-foreground/40 text-xs">Nota: este derecho no aplica a compras realizadas en nuestras sucursales físicas.</span>
        </p>

        {sent ? (
          <div className="bg-green-50 border border-green-200 rounded p-10 text-center">
            <CheckCircle size={40} className="text-green-500 mx-auto mb-3" />
            <h3 className="gaman-heading text-3xl text-green-800 mb-2">¡Solicitud de arrepentimiento registrada!</h3>
            <p className="text-sm text-green-700 mb-2">
              Recibirás una confirmación a tu email. Gestionaremos tu solicitud en un plazo máximo de <strong>10 días hábiles</strong>.
            </p>
            <p className="text-xs text-green-600">
              El reintegro se realizará con el mismo medio de pago utilizado en la compra.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Nombre completo *</label>
                <input required type="text" value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors"
                  placeholder="Juan Pérez" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">DNI *</label>
                <input required type="text" value={form.dni}
                  onChange={(e) => setForm({ ...form, dni: e.target.value })}
                  className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors"
                  placeholder="12.345.678" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Email *</label>
                <input required type="email" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors"
                  placeholder="juan@ejemplo.com" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Teléfono *</label>
                <input required type="tel" value={form.telefono}
                  onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                  className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors"
                  placeholder="(0299) 15-XXX-XXXX" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Número de compra / pedido *</label>
                <input required type="text" value={form.nroCompra}
                  onChange={(e) => setForm({ ...form, nroCompra: e.target.value })}
                  className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors"
                  placeholder="GAM-0001234" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Fecha de compra *</label>
                <input required type="date" value={form.fecha}
                  onChange={(e) => setForm({ ...form, fecha: e.target.value })}
                  className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Producto/s a devolver *</label>
              <input required type="text" value={form.producto}
                onChange={(e) => setForm({ ...form, producto: e.target.value })}
                className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors"
                placeholder="Nombre del producto tal como figura en la factura" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Motivo *</label>
              <textarea required rows={4} value={form.motivo}
                onChange={(e) => setForm({ ...form, motivo: e.target.value })}
                className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors resize-none"
                placeholder="Describí el motivo por el que ejercés el derecho de arrepentimiento..." />
            </div>

            <div className="bg-[#f7f7f7] rounded p-4 flex gap-3 text-sm text-foreground/70">
              <FileText size={16} className="text-[#BC1410] shrink-0 mt-0.5" />
              <p>Al enviar este formulario, declarás bajo juramento que la información proporcionada es veraz y que la compra fue realizada a través de canales digitales o telefónicos.</p>
            </div>

            <button type="submit"
              className="flex items-center gap-2 px-7 py-3 font-bold text-white rounded text-sm transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#BC1410" }}>
              <Send size={15} /> Ejercer derecho de arrepentimiento
            </button>
          </form>
        )}

        <div className="mt-8 text-xs text-foreground/50 space-y-1">
          <p>• El reintegro se procesará en un plazo máximo de 10 días hábiles desde la recepción de la solicitud.</p>
          <p>• El producto deberá ser devuelto en perfecto estado y con embalaje original dentro de los 5 días hábiles de aprobada la solicitud.</p>
          <p>• Los gastos de devolución corren por cuenta del consumidor, salvo que el producto presente defectos o no corresponda al pedido.</p>
        </div>
      </div>
    </div>
  );
}
