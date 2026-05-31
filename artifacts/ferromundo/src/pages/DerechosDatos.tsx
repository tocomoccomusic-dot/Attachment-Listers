import React, { useState } from "react";
import { Link } from "wouter";
import { ChevronRight, Eye, Edit, Trash2, Download, Ban, Send, CheckCircle } from "lucide-react";

const rights = [
  {
    icon: Eye,
    title: "Derecho de Acceso",
    desc: "Podés solicitar una copia de los datos personales que GAMAN tiene sobre vos y conocer su finalidad de tratamiento.",
  },
  {
    icon: Edit,
    title: "Derecho de Rectificación",
    desc: "Si tus datos son inexactos o están incompletos, podés solicitar su corrección o actualización.",
  },
  {
    icon: Trash2,
    title: "Derecho de Supresión",
    desc: "Podés pedir la eliminación de tus datos cuando ya no sean necesarios para los fines para los que fueron recopilados.",
  },
  {
    icon: Download,
    title: "Derecho de Portabilidad",
    desc: "Podés recibir tus datos en formato estructurado y legible para transferirlos a otro responsable.",
  },
  {
    icon: Ban,
    title: "Derecho de Oposición",
    desc: "Podés oponerte al tratamiento de tus datos para fines de marketing directo o comunicaciones comerciales.",
  },
];

export function DerechosDatos() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nombre: "", email: "", dni: "", derecho: "", detalle: "" });

  return (
    <div>
      <div style={{ backgroundColor: "#0C0D0D" }} className="py-10 px-4">
        <div className="container mx-auto">
          <p className="text-[#BC1410] text-xs font-bold uppercase tracking-widest mb-1">Legal</p>
          <h1 className="gaman-heading text-5xl md:text-6xl text-white">Derechos de Acceso a Datos</h1>
          <nav className="flex items-center gap-2 text-white/50 text-sm mt-2">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <ChevronRight size={14} />
            <span className="text-white">Derechos de Acceso a Datos</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="bg-[#f7f7f7] border-l-4 border-[#BC1410] p-5 mb-8 rounded-r text-sm text-foreground/70">
          Conforme a la <strong className="text-foreground">Ley 25.326 de Protección de Datos Personales</strong> de la República Argentina, 
          como titular de datos personales tenés los siguientes derechos frente a GAMAN Ferretería y Corralón.
        </div>

        {/* Rights grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {rights.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-4 p-4 bg-white border border-border rounded hover:border-[#BC1410] transition-colors">
              <div
                className="w-10 h-10 rounded flex items-center justify-center shrink-0"
                style={{ backgroundColor: "#BC1410" }}
              >
                <Icon size={18} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-sm text-[#0C0D0D] mb-1">{title}</p>
                <p className="text-xs text-foreground/70 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* How to exercise */}
        <h2 className="gaman-heading text-3xl text-[#0C0D0D] mb-4">¿Cómo ejercer tus derechos?</h2>
        <p className="text-sm text-foreground/70 mb-6">
          Para ejercer cualquiera de los derechos mencionados, completá el siguiente formulario. 
          Te responderemos dentro de los <strong>10 días hábiles</strong> desde la recepción de tu solicitud, 
          conforme lo establece la Ley 25.326.
        </p>

        {sent ? (
          <div className="bg-green-50 border border-green-200 rounded p-8 text-center">
            <CheckCircle size={36} className="text-green-500 mx-auto mb-3" />
            <h3 className="gaman-heading text-2xl text-green-800 mb-2">¡Solicitud recibida!</h3>
            <p className="text-sm text-green-700">Procesaremos tu solicitud en un plazo máximo de 10 días hábiles.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="space-y-4 bg-[#f7f7f7] p-6 rounded border border-border"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Nombre completo *</label>
                <input required type="text" value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  className="w-full border border-border bg-white rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors"
                  placeholder="Juan Pérez" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">DNI *</label>
                <input required type="text" value={form.dni}
                  onChange={(e) => setForm({ ...form, dni: e.target.value })}
                  className="w-full border border-border bg-white rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors"
                  placeholder="12.345.678" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Email *</label>
              <input required type="email" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-border bg-white rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors"
                placeholder="juan@ejemplo.com" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Derecho que desea ejercer *</label>
              <select required value={form.derecho}
                onChange={(e) => setForm({ ...form, derecho: e.target.value })}
                className="w-full border border-border bg-white rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors">
                <option value="">Seleccioná una opción</option>
                <option>Acceso a mis datos</option>
                <option>Rectificación de datos</option>
                <option>Supresión de datos</option>
                <option>Portabilidad de datos</option>
                <option>Oposición al tratamiento</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Detalle de la solicitud</label>
              <textarea rows={4} value={form.detalle}
                onChange={(e) => setForm({ ...form, detalle: e.target.value })}
                className="w-full border border-border bg-white rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors resize-none"
                placeholder="Describí tu solicitud con el mayor detalle posible..." />
            </div>
            <button type="submit"
              className="flex items-center gap-2 px-7 py-3 font-bold text-white rounded text-sm transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#BC1410" }}>
              <Send size={15} /> Enviar solicitud
            </button>
          </form>
        )}

        <p className="mt-6 text-xs text-foreground/50">
          También podés ejercer tus derechos enviando una nota a <a href="mailto:ventas@gamanferreteria.com.ar" className="text-[#BC1410] hover:underline">ventas@gamanferreteria.com.ar</a> o 
          presentándote en cualquier sucursal GAMAN con tu DNI.
        </p>
      </div>
    </div>
  );
}
