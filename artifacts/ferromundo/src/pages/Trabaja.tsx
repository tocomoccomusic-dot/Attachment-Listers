import React, { useState } from "react";
import { Link } from "wouter";
import { ChevronRight, Upload, CheckCircle, Users, TrendingUp, Heart } from "lucide-react";

export function Trabaja() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    nombre: "", email: "", telefono: "", dni: "",
    puesto: "", experiencia: "", mensaje: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ backgroundColor: "#0C0D0D" }} className="py-10 px-4">
        <div className="container mx-auto">
          <p className="text-[#BC1410] text-xs font-bold uppercase tracking-widest mb-1">Sumate al equipo</p>
          <h1 className="gaman-heading text-5xl md:text-6xl text-white">Trabajá en GAMAN</h1>
          <nav className="flex items-center gap-2 text-white/50 text-sm mt-2">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <ChevronRight size={14} />
            <span className="text-white">Trabajá con nosotros</span>
          </nav>
        </div>
      </div>

      {/* Values */}
      <section style={{ backgroundColor: "#BC1410" }} className="py-10 px-4">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-white text-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Users size={22} />
            </div>
            <h3 className="gaman-heading text-2xl">Equipo Humano</h3>
            <p className="text-sm text-white/80">Un ambiente de trabajo colaborativo y de crecimiento mutuo.</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <TrendingUp size={22} />
            </div>
            <h3 className="gaman-heading text-2xl">Crecimiento Real</h3>
            <p className="text-sm text-white/80">Capacitaciones, beneficios y oportunidades de desarrollo profesional.</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Heart size={22} />
            </div>
            <h3 className="gaman-heading text-2xl">Empresa Local</h3>
            <p className="text-sm text-white/80">Somos parte de la comunidad neuquina. Trabajamos con pasión y compromiso.</p>
          </div>
        </div>
      </section>

      {/* Form */}
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <h2 className="gaman-heading text-4xl text-[#0C0D0D] mb-2">Dejanos tu CV</h2>
        <p className="text-foreground/60 text-sm mb-8">
          Completá el formulario y te contactaremos cuando tengamos una oportunidad que se adapte a tu perfil.
        </p>

        {sent ? (
          <div className="bg-green-50 border border-green-200 rounded p-10 text-center">
            <CheckCircle size={40} className="text-green-500 mx-auto mb-4" />
            <h3 className="gaman-heading text-3xl text-green-800 mb-2">¡Recibimos tu postulación!</h3>
            <p className="text-green-700 text-sm">Te contactaremos cuando tengamos una posición disponible. ¡Gracias por tu interés!</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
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
                <label className="block text-sm font-semibold mb-1">Puesto de interés *</label>
                <select required value={form.puesto}
                  onChange={(e) => setForm({ ...form, puesto: e.target.value })}
                  className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors bg-white">
                  <option value="">Seleccioná un puesto</option>
                  <option>Vendedor/a en sucursal</option>
                  <option>Repositor/a</option>
                  <option>Operario/a de depósito</option>
                  <option>Chofer de reparto</option>
                  <option>Técnico de servicio</option>
                  <option>Administrativo/a</option>
                  <option>Otro</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Años de experiencia *</label>
                <select required value={form.experiencia}
                  onChange={(e) => setForm({ ...form, experiencia: e.target.value })}
                  className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors bg-white">
                  <option value="">Seleccioná</option>
                  <option>Sin experiencia</option>
                  <option>Menos de 1 año</option>
                  <option>1 a 3 años</option>
                  <option>3 a 5 años</option>
                  <option>Más de 5 años</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Adjuntar CV</label>
              <div className="border-2 border-dashed border-border rounded p-6 text-center cursor-pointer hover:border-[#BC1410] transition-colors">
                <Upload size={24} className="text-[#A09B9B] mx-auto mb-2" />
                <p className="text-sm text-foreground/60">Arrastrá tu CV aquí o <span className="text-[#BC1410] font-semibold">seleccioná un archivo</span></p>
                <p className="text-xs text-foreground/40 mt-1">PDF, DOC o DOCX · Máximo 5MB</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Comentario adicional</label>
              <textarea rows={4} value={form.mensaje}
                onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                className="w-full border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#BC1410] transition-colors resize-none"
                placeholder="Contanos algo sobre vos o tu experiencia en el rubro..." />
            </div>
            <button type="submit"
              className="w-full py-3 font-bold text-white rounded transition-opacity hover:opacity-90 text-base"
              style={{ backgroundColor: "#BC1410" }}>
              Enviar postulación
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
