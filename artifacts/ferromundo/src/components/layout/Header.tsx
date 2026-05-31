import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, ShoppingCart, Menu, Phone, MapPin, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import gamanLogo from "@assets/Screenshot_2026-05-16_at_21-48-45_GAMAN_MANUAL_DE_LA_MARCA_-_G_1780222190569.png";

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Ofertas", href: "/ofertas" },
  { label: "Sucursales", href: "/sucursales" },
  { label: "Contacto", href: "/contacto" },
  {
    label: "Atención al Cliente",
    href: "#",
    children: [
      { label: "Preguntas Frecuentes", href: "/faq" },
      { label: "Trabajá con nosotros", href: "/trabaja" },
      { label: "Servicio Técnico STIHL", href: "/servicio-tecnico" },
    ],
  },
];

export function Header() {
  const [location] = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      {/* Top bar — Negro */}
      <div style={{ backgroundColor: "#0C0D0D" }} className="text-white py-1.5 px-4 text-xs hidden md:block">
        <div className="container mx-auto flex justify-between items-center gap-4">
          <div className="flex gap-6">
            <a href="tel:02994470000" className="flex items-center gap-1.5 hover:text-[#BC1410] transition-colors">
              <Phone size={12} />
              (0299) 447-0000
            </a>
            <span className="flex items-center gap-1.5 text-white/60">
              <MapPin size={12} />
              Neuquén · Plottier — Envíos al Alto Valle
            </span>
          </div>
          <div className="flex gap-4 text-white/70">
            <Link href="/faq" className="hover:text-[#BC1410] transition-colors">Ayuda</Link>
            <Link href="/trabaja" className="hover:text-[#BC1410] transition-colors">Trabajá con nosotros</Link>
          </div>
        </div>
      </div>

      {/* Main header — White */}
      <div className="bg-white border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4 md:gap-6">

            {/* Mobile hamburger */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] p-0">
                <div style={{ backgroundColor: "#0C0D0D" }} className="p-4">
                  <img src={gamanLogo} alt="GAMAN" className="h-12 object-contain brightness-0 invert" />
                </div>
                <nav className="flex flex-col p-4 gap-1">
                  <Link href="/" className="py-3 px-2 border-b border-border font-semibold text-foreground hover:text-[#BC1410]">Inicio</Link>
                  <Link href="/ofertas" className="py-3 px-2 border-b border-border font-semibold text-foreground hover:text-[#BC1410]">Ofertas</Link>
                  <Link href="/sucursales" className="py-3 px-2 border-b border-border font-semibold text-foreground hover:text-[#BC1410]">Sucursales</Link>
                  <Link href="/contacto" className="py-3 px-2 border-b border-border font-semibold text-foreground hover:text-[#BC1410]">Contacto</Link>
                  <Link href="/faq" className="py-3 px-2 border-b border-border font-semibold text-foreground hover:text-[#BC1410]">Preguntas Frecuentes</Link>
                  <Link href="/trabaja" className="py-3 px-2 border-b border-border font-semibold text-foreground hover:text-[#BC1410]">Trabajá con nosotros</Link>
                  <Link href="/servicio-tecnico" className="py-3 px-2 border-b border-border font-semibold text-foreground hover:text-[#BC1410]">Servicio Técnico STIHL</Link>
                </nav>
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <img src={gamanLogo} alt="GAMAN Ferretería y Corralón" className="h-12 md:h-14 object-contain" />
            </Link>

            {/* Search bar — Desktop */}
            <div className="hidden md:flex flex-1 max-w-2xl relative">
              <Input
                type="search"
                placeholder="Buscá herramientas, materiales, marcas..."
                className="w-full rounded-full border-2 border-gray-200 focus-visible:border-[#BC1410] focus-visible:ring-0 pr-12 text-sm"
              />
              <button
                style={{ backgroundColor: "#BC1410" }}
                className="absolute right-0 top-0 h-full px-4 rounded-r-full text-white hover:opacity-90 transition-opacity flex items-center justify-center"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>

            {/* Cart */}
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/5492994470000"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex items-center gap-2 text-sm font-semibold text-white px-4 py-2 rounded transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#25D366" }}
              >
                <svg className="h-4 w-4 fill-white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp
              </a>
              <Button
                variant="outline"
                className="relative border-2 border-[#BC1410] text-[#BC1410] hover:bg-[#BC1410] hover:text-white transition-colors font-bold"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="hidden sm:inline ml-2">Carrito</span>
              </Button>
            </div>
          </div>

          {/* Mobile search */}
          <div className="mt-3 flex relative md:hidden">
            <Input type="search" placeholder="Buscar..." className="w-full rounded-full border-2 border-gray-200 pr-12 text-sm" />
            <button
              style={{ backgroundColor: "#BC1410" }}
              className="absolute right-0 top-0 h-full px-4 rounded-r-full text-white flex items-center"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Nav — Negro */}
      <div style={{ backgroundColor: "#0C0D0D" }} className="hidden md:block">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-0">
            {navLinks.map((link) => {
              const isActive = location === link.href;
              if (link.children) {
                return (
                  <div
                    key={link.label}
                    className="relative group"
                    onMouseEnter={() => setOpenDropdown(link.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button className="flex items-center gap-1 px-4 py-3 text-sm font-semibold text-white/80 hover:text-white hover:bg-white/10 transition-colors">
                      {link.label}
                      <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
                    </button>
                    {openDropdown === link.label && (
                      <div className="absolute top-full left-0 bg-white border border-border shadow-lg min-w-[200px] z-50">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-4 py-3 text-sm font-medium text-foreground hover:bg-[#BC1410] hover:text-white transition-colors border-b border-border last:border-0"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-white bg-[#BC1410]"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
