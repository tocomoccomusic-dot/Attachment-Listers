import React from "react";
import { Link } from "wouter";
import { ChevronRight, Wrench, Phone, MapPin, Clock, CheckCircle, AlertCircle } from "lucide-react";

export function ServicioTecnico() {
  const services = [
    "Reparación de motosierras STIHL",
    "Mantenimiento de bordeadoras y desbrozadoras",
    "Servicio de sopladoras y aspiradoras",
    "Reparación de cortasetos y podadoras",
    "Diagnóstico de equipos de jardín",
    "Cambio de cadenas y barras",
    "Afilado profesional de cadenas",
    "Reparación de herramientas eléctricas (otras marcas)",
  ];

  return (
    <div>
      {/* Header */}
      <div style={{ backgroundColor: "#0C0D0D" }} className="py-10 px-4">
        <div className="container mx-auto">
          <p className="text-[#BC1410] text-xs font-bold uppercase tracking-widest mb-1">Taller autorizado</p>
          <h1 className="gaman-heading text-5xl md:text-6xl text-white">Servicio Técnico STIHL</h1>
          <nav className="flex items-center gap-2 text-white/50 text-sm mt-2">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <ChevronRight size={14} />
            <span className="text-white">Servicio Técnico STIHL</span>
          </nav>
        </div>
      </div>

      {/* Hero STIHL */}
      <section
        className="relative py-20 text-white overflow-hidden"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1592424001807-6b074a3861fb?auto=format&fit=crop&q=80&w=2000)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(12,13,13,0.80)" }} />
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-xl">
            <div className="inline-block bg-[#BC1410] px-3 py-1 text-xs font-bold text-white uppercase tracking-widest mb-4 rounded">
              Distribuidor Oficial STIHL — Neuquén
            </div>
            <h2 className="gaman-heading text-5xl md:text-6xl text-white mb-4">Taller de Service Autorizado</h2>
            <p className="text-white/70 text-base mb-6">
              GAMAN cuenta con técnicos certificados por STIHL para el mantenimiento y reparación de todos los equipos de la marca. Garantía de fábrica en todos los trabajos.
            </p>
            <a
              href="https://wa.me/5492994470000?text=Hola,%20necesito%20servicio%20técnico%20STIHL"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 font-bold text-white rounded text-sm transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#25D366" }}
            >
              <svg className="h-5 w-5 fill-white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Solicitar turno por WhatsApp
            </a>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Services list */}
          <div className="lg:col-span-2">
            <h2 className="gaman-heading text-4xl text-[#0C0D0D] mb-6">Servicios disponibles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-10">
              {services.map((service) => (
                <div key={service} className="flex items-start gap-3 p-4 bg-[#f7f7f7] rounded border border-border">
                  <CheckCircle size={18} className="text-[#BC1410] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-foreground">{service}</span>
                </div>
              ))}
            </div>

            {/* Important notice */}
            <div className="bg-amber-50 border border-amber-200 rounded p-5 flex gap-3">
              <AlertCircle size={20} className="text-amber-600 shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-bold text-amber-800 mb-1">Importante</p>
                <p className="text-amber-700">
                  Para equipos en garantía, es necesario presentar el comprobante de compra. 
                  Los presupuestos de reparación son gratuitos y sin compromiso. 
                  Los plazos de entrega varían según la disponibilidad de repuestos.
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar info */}
          <div className="space-y-4">
            <div className="bg-[#0C0D0D] text-white rounded p-6">
              <h3 className="gaman-heading text-2xl mb-5">Taller Central</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="text-[#BC1410] shrink-0 mt-0.5" />
                  <span className="text-white/80">Av. Argentina 1230, Neuquén Capital</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={16} className="text-[#BC1410] shrink-0 mt-0.5" />
                  <a href="tel:02994470000" className="text-white/80 hover:text-white transition-colors">(0299) 447-0000</a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={16} className="text-[#BC1410] shrink-0 mt-0.5" />
                  <div className="text-white/80">
                    <p>Lun–Vie: 8:00–17:00 hs</p>
                    <p>Sáb: 8:00–12:00 hs</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Wrench size={16} className="text-[#BC1410] shrink-0 mt-0.5" />
                  <span className="text-white/80">Técnicos certificados STIHL</span>
                </li>
              </ul>
            </div>

            <div className="border-2 border-[#BC1410] rounded p-5 text-center">
              <p className="gaman-heading text-2xl text-[#0C0D0D] mb-2">¿Necesitás repuestos?</p>
              <p className="text-sm text-foreground/60 mb-4">Contamos con stock de repuestos originales STIHL para entrega inmediata.</p>
              <Link
                href="/contacto"
                className="inline-block w-full py-2.5 font-bold text-white text-sm rounded transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#BC1410" }}
              >
                Consultar disponibilidad
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
