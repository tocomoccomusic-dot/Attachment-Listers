import React, { useState } from "react";
import { Link } from "wouter";
import { MapPin, Phone, Mail, Clock, ChevronRight, Send } from "lucide-react";

export function Contacto() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nombre: "", email: "", telefono: "", asunto: "", mensaje: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ backgroundColor: "#0C0D0D" }} className="py-10 px-4">
        <div className="container mx-auto">
          <p className="text-[#BC1410] text-xs font-bold uppercase tracking-widest mb-1">Hablemos</p>
          <h1 className="gaman-heading text-5xl md:text-6xl text-white">Contacto</h1>
          <nav className="flex items-center gap-2 text-white/50 text-sm mt-2">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <ChevronRight size={14} />
            <span className="text-white">Contacto</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Contact info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[#f7f7f7] rounded border border-border p-6">
              <h2 className="gaman-heading text-2xl text-[#0C0D0D] mb-5">Información de Contacto</h2>
              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded flex items-center justify-center shrink-0" style={{ backgroundColor: "#BC1410" }}>
                    <Phone size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-[#0C0D0D]">Teléfono</p>
                    <a href="tel:02994470000" className="text-foreground/70 hover:text-[#BC1410] transition-colors">(0299) 447-0000</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded flex items-center justify-center shrink-0" style={{ backgroundColor: "#BC1410" }}>
                    <Mail size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-[#0C0D0D]">Email</p>
                    <a href="mailto:ventas@gamanferreteria.com.ar" className="text-foreground/70 hover:text-[#BC1410] transition-colors">ventas@gamanferreteria.com.ar</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded flex items-center justify-center shrink-0" style={{ backgroundColor: "#BC1410" }}>
                    <MapPin size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-[#0C0D0D]">Sede Principal</p>
                    <p className="text-foreground/70">Av. Argentina 1230, Neuquén Capital</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded flex items-center justify-center shrink-0" style={{ backgroundColor: "#BC1410" }}>
                    <Clock size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-[#0C0D0D]">Horarios</p>
                    <p className="text-foreground/70">Lun–Vie: 8:00–18:00 hs</p>
                    <p className="text-foreground/70">Sábados: 8:00–13:00 hs</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/5492994470000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded font-bold text-white transition-opacity hover:opacity-90 text-sm"
              style={{ backgroundColor: "#25D366" }}
            >
              <svg className="h-6 w-6 fill-white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              <div>
                <p className="text-base">Chateá con nosotros</p>
                <p className="text-xs font-normal text-white/80">Respuesta rápida por WhatsApp</p>
              </div>
            </a>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2">
            <h2 className="gaman-heading text-3xl text-[#0C0D0D] mb-6">Envianos un Mensaje</h2>
            {sent ? (
              <div className="bg-green-50 border border-green-200 rounded p-8 text-center">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send size={24} className="text-green-600" />
                </div>
                <h3 className="gaman-heading text-2xl text-green-800 mb-2">¡Mensaje enviado!</h3>
                <p className="text-green-700 text-sm">Te respondemos en menos de 24 horas hábiles.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1">Nombre completo *</label>
                    <input
                      required
                      type="text"
                      value={form.nombre}
                      onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                      className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors"
                      placeholder="Juan Pérez"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1">Email *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors"
                      placeholder="juan@ejemplo.com"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1">Teléfono</label>
                    <input
                      type="tel"
                      value={form.telefono}
                      onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                      className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors"
                      placeholder="(0299) 15-XXX-XXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1">Asunto *</label>
                    <select
                      required
                      value={form.asunto}
                      onChange={(e) => setForm({ ...form, asunto: e.target.value })}
                      className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors bg-white"
                    >
                      <option value="">Seleccioná un asunto</option>
                      <option>Consulta de productos</option>
                      <option>Solicitud de presupuesto</option>
                      <option>Consulta de envíos</option>
                      <option>Servicio técnico</option>
                      <option>Reclamo / sugerencia</option>
                      <option>Otro</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-1">Mensaje *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.mensaje}
                    onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                    className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors resize-none"
                    placeholder="Escribí tu consulta aquí..."
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-8 py-3 font-bold text-white rounded transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#BC1410" }}
                >
                  <Send size={16} /> Enviar mensaje
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
