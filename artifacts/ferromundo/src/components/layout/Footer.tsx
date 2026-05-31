import React from "react";
import { Link } from "wouter";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1A2530] text-white pt-16 pb-8 border-t-[8px] border-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand & About */}
          <div>
            <h3 className="text-2xl font-bold font-sans tracking-tight mb-6 text-white">FERROMUNDO</h3>
            <p className="text-white/70 mb-6 leading-relaxed">
              La ferretería de confianza en la Patagonia. Herramientas, materiales y soluciones para profesionales de la construcción y el hogar desde 1995.
            </p>
            <div className="flex space-x-4">
              {/* Social Placeholders */}
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">
                <span className="font-bold">F</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">
                <span className="font-bold">I</span>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold font-sans mb-6 text-white">Contacto</h4>
            <ul className="space-y-4 text-white/80">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">0800-FERROMUNDO</p>
                  <p className="text-sm">Lunes a Viernes de 8:00 a 18:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <p>contacto@ferromundo.com.ar</p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <p>Ruta 22 Km 1214, Neuquén, Argentina</p>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-lg font-bold font-sans mb-6 text-white">Sucursales</h4>
            <ul className="space-y-4 text-white/80">
              <li>
                <p className="font-semibold text-white">Neuquén Centro</p>
                <p className="text-sm">Ruta 22 Km 1214</p>
              </li>
              <li>
                <p className="font-semibold text-white">Cipolletti</p>
                <p className="text-sm">Ruta 151 Km 3</p>
              </li>
              <li>
                <p className="font-semibold text-white">General Roca</p>
                <p className="text-sm">Ruta 22 y San Juan</p>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-bold font-sans mb-6 text-white">Atención al Cliente</h4>
            <ul className="space-y-3 text-white/80">
              <li><Link href="/envios" className="hover:text-secondary transition-colors">Política de Envíos</Link></li>
              <li><Link href="/devoluciones" className="hover:text-secondary transition-colors">Cambios y Devoluciones</Link></li>
              <li><Link href="/facturacion" className="hover:text-secondary transition-colors">Facturación A y B</Link></li>
              <li><Link href="/presupuestos" className="hover:text-secondary transition-colors">Solicitar Presupuesto</Link></li>
              <li><Link href="/componentes" className="hover:text-secondary transition-colors">Guía de Componentes (Dev)</Link></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>© {new Date().getFullYear()} Ferromundo. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <Link href="/terminos" className="hover:text-white transition-colors">Términos y Condiciones</Link>
            <Link href="/privacidad" className="hover:text-white transition-colors">Políticas de Privacidad</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
