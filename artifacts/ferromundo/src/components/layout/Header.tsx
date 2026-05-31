import React from "react";
import { Link } from "wouter";
import { Search, ShoppingCart, Menu, Phone, MapPin, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logoPath from "@assets/ferromundo-logo.png";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Header() {
  const navLinks = [
    { label: "Inicio", href: "/" },
    { label: "Ofertas", href: "/ofertas" },
    { label: "Sucursales", href: "/sucursales" },
    { label: "Contacto", href: "/contacto" },
    { label: "Componentes", href: "/componentes" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-border shadow-sm">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-1.5 px-4 hidden md:block text-sm font-medium">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex gap-4">
            <span className="flex items-center gap-1.5"><Phone size={14} /> 0800-FERROMUNDO</span>
            <span className="flex items-center gap-1.5"><MapPin size={14} /> Envíos a todo Neuquén y Alto Valle</span>
          </div>
          <div className="flex gap-4">
            <Link href="/ayuda" className="hover:text-primary-foreground/80">Ayuda</Link>
            <Link href="/seguimiento" className="hover:text-primary-foreground/80">Seguimiento de envío</Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4 md:gap-8">
          
          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-foreground">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.href} 
                      href={link.href}
                      className="text-lg font-semibold text-foreground py-2 border-b border-border"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          {/* Logo */}
          <Link href="/" className="flex items-center">
            <img src={logoPath} alt="Ferromundo" className="h-10 md:h-12 object-contain" />
          </Link>

          {/* Search - Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl relative">
            <Input 
              type="search" 
              placeholder="Buscar herramientas, materiales, marcas..." 
              className="w-full pr-12 border-primary/20 focus-visible:ring-primary rounded-full bg-muted/50"
            />
            <Button size="icon" className="absolute right-0 top-0 rounded-l-none rounded-r-full hover:bg-primary/90">
              <Search className="h-4 w-4" />
            </Button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <Button variant="ghost" size="icon" className="hidden md:flex text-foreground hover:text-primary">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="outline" className="relative border-primary/20 text-foreground hover:bg-primary hover:text-primary-foreground transition-colors group">
              <ShoppingCart className="h-5 w-5 mr-0 sm:mr-2" />
              <span className="hidden sm:inline font-semibold">Mi Carrito</span>
              <span className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                3
              </span>
            </Button>
          </div>
        </div>

        {/* Search - Mobile */}
        <div className="mt-4 flex relative md:hidden">
          <Input 
            type="search" 
            placeholder="Buscar..." 
            className="w-full pr-12 border-primary/20 bg-muted/50"
          />
          <Button size="icon" className="absolute right-0 top-0 rounded-l-none">
            <Search className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:block border-t border-border">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-8 py-3">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className="text-sm font-semibold text-foreground/80 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
