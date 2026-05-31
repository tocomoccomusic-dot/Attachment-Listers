import React from "react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { TitleBar } from "@/components/layout/TitleBar";
import { HeroBanner } from "@/components/layout/HeroBanner";
import { PromoBanner } from "@/components/layout/PromoBanner";
import { CategoryStrip } from "@/components/layout/CategoryStrip";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { ProductGrid } from "@/components/layout/ProductGrid";
import { products, categories } from "@/data/mockData";

export function Components() {
  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24">
      <div className="bg-slate-900 text-white py-12 px-6 mb-12">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-4 font-mono">Componentes de Diseño</h1>
          <p className="text-slate-400 text-lg max-w-2xl">
            Catálogo interno de componentes reutilizables para el desarrollo de la interfaz de Ferromundo.
            Cada componente está diseñado para ser composable y responder a la identidad visual de la marca.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 space-y-24">
        
        {/* HeroBanner Showcase */}
        <div className="space-y-6">
          <div className="border-l-4 border-primary pl-4">
            <h2 className="text-2xl font-bold font-mono text-slate-800">HeroBanner</h2>
            <p className="text-slate-600">Banner principal de ancho completo. Usado para cabeceras de página.</p>
            <div className="mt-2 text-sm bg-slate-200 p-3 rounded font-mono text-slate-700">
              Props: title, subtitle, ctaLabel, ctaHref, backgroundImage?, backgroundColor?
            </div>
          </div>
          
          <div className="border border-slate-300 rounded-xl overflow-hidden shadow-sm bg-white">
            <HeroBanner 
              title="Herramientas Profesionales"
              subtitle="Calidad garantizada para tu obra."
              ctaLabel="Ver Catálogo"
              ctaHref="#"
              backgroundImage="https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=1200"
            />
          </div>

          <div className="border border-slate-300 rounded-xl overflow-hidden shadow-sm bg-white mt-4">
            <HeroBanner 
              title="Solo Color (Sin Imagen)"
              subtitle="También puede usarse solo con colores sólidos."
              ctaLabel="Ver más"
              ctaHref="#"
              backgroundColor="bg-primary"
            />
          </div>
        </div>

        {/* TitleBar Showcase */}
        <div className="space-y-6">
          <div className="border-l-4 border-primary pl-4">
            <h2 className="text-2xl font-bold font-mono text-slate-800">TitleBar</h2>
            <p className="text-slate-600">Cabecera de sección. Alinea el título a la izquierda y un enlace opcional a la derecha.</p>
            <div className="mt-2 text-sm bg-slate-200 p-3 rounded font-mono text-slate-700">
              Props: title, subtitle?, linkLabel?, linkHref?
            </div>
          </div>
          
          <div className="border border-slate-300 rounded-xl p-8 shadow-sm bg-white">
            <TitleBar 
              title="Sección Completa" 
              subtitle="Con subtítulo explicativo y enlace a ver más."
              linkLabel="Ver todo el catálogo"
              linkHref="#"
            />
            
            <div className="h-12"></div>
            
            <TitleBar 
              title="Sección Simple" 
            />
          </div>
        </div>

        {/* PromoBanner Showcase */}
        <div className="space-y-6">
          <div className="border-l-4 border-primary pl-4">
            <h2 className="text-2xl font-bold font-mono text-slate-800">PromoBanner</h2>
            <p className="text-slate-600">Banners promocionales flexibles. Se pueden apilar o poner en grilla.</p>
            <div className="mt-2 text-sm bg-slate-200 p-3 rounded font-mono text-slate-700">
              Props: title, description, image?, backgroundColor, ctaLabel?, ctaHref?
            </div>
          </div>
          
          <div className="border border-slate-300 rounded-xl p-8 shadow-sm bg-white space-y-6">
            {/* Full Width */}
            <PromoBanner 
              title="Lanzamiento Especial"
              description="Nuevos productos de la línea Dewalt ya disponibles en todas nuestras sucursales."
              backgroundColor="bg-primary"
              ctaLabel="Descubrir"
              ctaHref="#"
            />
            
            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <PromoBanner 
                title="Pinturas"
                description="30% OFF"
                backgroundColor="bg-secondary text-secondary-foreground"
                image="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400"
              />
              <PromoBanner 
                title="Herramientas"
                description="Envío gratis"
                backgroundColor="bg-slate-800"
                image="https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=400"
              />
            </div>
          </div>
        </div>

        {/* CategoryStrip Showcase */}
        <div className="space-y-6">
          <div className="border-l-4 border-primary pl-4">
            <h2 className="text-2xl font-bold font-mono text-slate-800">CategoryStrip</h2>
            <p className="text-slate-600">Fila scrolleable horizontalmente para navegación de categorías rápida.</p>
            <div className="mt-2 text-sm bg-slate-200 p-3 rounded font-mono text-slate-700">
              Props: categories (Array de {'{label, icon?}'})
            </div>
          </div>
          
          <div className="border border-slate-300 rounded-xl overflow-hidden shadow-sm bg-white">
            <CategoryStrip categories={categories} />
          </div>
        </div>

        {/* Breadcrumb Showcase */}
        <div className="space-y-6">
          <div className="border-l-4 border-primary pl-4">
            <h2 className="text-2xl font-bold font-mono text-slate-800">Breadcrumb</h2>
            <p className="text-slate-600">Navegación de rastro de migas de pan.</p>
            <div className="mt-2 text-sm bg-slate-200 p-3 rounded font-mono text-slate-700">
              Props: items (Array de {'{label, href?}'})
            </div>
          </div>
          
          <div className="border border-slate-300 rounded-xl p-8 shadow-sm bg-white">
            <Breadcrumb 
              items={[
                { label: "Herramientas", href: "#" },
                { label: "Eléctricas", href: "#" },
                { label: "Taladros" }
              ]} 
            />
          </div>
        </div>

        {/* ProductGrid Showcase */}
        <div className="space-y-6">
          <div className="border-l-4 border-primary pl-4">
            <h2 className="text-2xl font-bold font-mono text-slate-800">ProductGrid</h2>
            <p className="text-slate-600">Grilla de productos responsive con tarjetas de producto integradas.</p>
            <div className="mt-2 text-sm bg-slate-200 p-3 rounded font-mono text-slate-700">
              Props: products (Array), columns? (2|3|4|6)
            </div>
          </div>
          
          <div className="border border-slate-300 rounded-xl p-8 shadow-sm bg-white bg-slate-50">
            <h3 className="mb-4 font-mono font-semibold text-slate-500">columns=4 (Default)</h3>
            <ProductGrid products={products.slice(0, 4)} columns={4} />
            
            <div className="h-12"></div>
            
            <h3 className="mb-4 font-mono font-semibold text-slate-500">columns=6 (Para listados más densos)</h3>
            <ProductGrid products={products.slice(0, 6)} columns={6} />
          </div>
        </div>

      </div>
    </div>
  );
}
