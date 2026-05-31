import React from "react";
import { Link } from "wouter";
import { ArrowRight, ChevronRight, ShoppingCart, MapPin, Phone, Wrench, Hammer, Paintbrush, Package, Zap, Droplet, TreePine, ShowerHead } from "lucide-react";
import { products, categories } from "@/data/mockData";
import promoBanner from "@assets/708854094_17916810168382778_3811657083373462501_n_1780222190569.jpeg";

const iconMap: Record<string, React.ElementType> = {
  Wrench, Hammer, Paintbrush, Package, Zap, Droplet, TreePine, ShowerHead,
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(price);

export function Home() {
  const featuredProducts = products.slice(0, 8);
  const offerProducts = products.filter((p) => p.isOffer).slice(0, 8);
  const corralónProducts = products.filter((p) => ["Construcción", "Corralón"].includes(p.category)).slice(0, 4);

  return (
    <div className="w-full">

      {/* ── HERO ── */}
      <section
        className="relative min-h-[520px] flex items-center justify-center text-white overflow-hidden"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1581141849291-1125c7b692b5?auto=format&fit=crop&q=80&w=2000)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(12,13,13,0.72)" }} />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <p className="text-[#BC1410] font-semibold text-sm uppercase tracking-widest mb-3">Ferretería y Corralón — Neuquén</p>
          <h1 className="gaman-heading text-6xl md:text-8xl leading-none mb-4 text-white">
            Todo para<br />tu obra
          </h1>
          <p className="text-white/80 text-lg md:text-xl mb-8 max-w-xl mx-auto">
            Herramientas, materiales y soluciones para profesionales y el hogar. Envíos al Alto Valle.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/ofertas"
              className="inline-flex items-center gap-2 px-7 py-3 font-bold text-white rounded transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#BC1410" }}
            >
              Ver Ofertas <ArrowRight size={18} />
            </Link>
            <Link
              href="/sucursales"
              className="inline-flex items-center gap-2 px-7 py-3 font-bold border-2 border-white text-white rounded hover:bg-white hover:text-[#0C0D0D] transition-colors"
            >
              <MapPin size={18} /> Sucursales
            </Link>
          </div>
        </div>
      </section>

      {/* ── CATEGORÍAS ── */}
      <section className="bg-white border-b border-border py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
            {categories.map((cat) => {
              const Icon = iconMap[cat.icon] ?? Package;
              return (
                <Link
                  key={cat.id}
                  href={`/ofertas?categoria=${cat.label}`}
                  className="group flex flex-col items-center gap-2 p-3 rounded hover:bg-[#BC1410]/8 transition-colors text-center"
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-colors group-hover:bg-[#BC1410]"
                    style={{ backgroundColor: "#f3f4f6" }}
                  >
                    <Icon size={22} className="text-[#0C0D0D] group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-xs font-semibold text-foreground/80 group-hover:text-[#BC1410] transition-colors leading-tight">{cat.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PRODUCTOS DESTACADOS ── */}
      <section className="bg-[#f7f7f7] py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[#BC1410] text-xs font-bold uppercase tracking-widest mb-1">Catálogo</p>
              <h2 className="gaman-heading text-4xl md:text-5xl text-[#0C0D0D]">Productos Destacados</h2>
            </div>
            <Link href="/ofertas" className="hidden md:flex items-center gap-1 text-sm font-semibold text-[#BC1410] hover:underline">
              Ver todos <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {featuredProducts.map((product) => (
              <Link key={product.id} href={`/producto/${product.id}`} className="group">
                <div className="bg-white border border-border rounded overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative aspect-square overflow-hidden bg-white">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105 mix-blend-multiply p-4"
                    />
                    {product.isOffer && (
                      <span
                        className="absolute top-2 left-2 text-white text-xs font-bold px-2 py-0.5 rounded"
                        style={{ backgroundColor: "#BC1410" }}
                      >
                        -{product.discount}%
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-[#A09B9B] font-medium mb-1">{product.category}</p>
                    <h3 className="text-sm font-semibold text-foreground line-clamp-2 min-h-[2.5rem] group-hover:text-[#BC1410] transition-colors">
                      {product.name}
                    </h3>
                    <div className="mt-2">
                      {product.originalPrice && (
                        <p className="text-xs text-[#A09B9B] line-through">{formatPrice(product.originalPrice)}</p>
                      )}
                      <p className="text-lg font-bold text-[#0C0D0D]">{formatPrice(product.price)}</p>
                    </div>
                    <button
                      className="mt-3 w-full text-white text-xs font-bold py-2 rounded transition-opacity hover:opacity-90 flex items-center justify-center gap-1"
                      style={{ backgroundColor: "#BC1410" }}
                    >
                      <ShoppingCart size={13} /> Agregar al carrito
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── BANNER PROMOS DE MAYO ── */}
      <section className="w-full">
        <img
          src={promoBanner}
          alt="Promos de Mayo — Cuotas con todos los bancos"
          className="w-full object-cover max-h-64 md:max-h-80"
        />
      </section>

      {/* ── CORRALÓN Y CONSTRUCCIÓN ── */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[#BC1410] text-xs font-bold uppercase tracking-widest mb-1">Materiales</p>
              <h2 className="gaman-heading text-4xl md:text-5xl text-[#0C0D0D]">Corralón y Construcción</h2>
            </div>
            <Link href="/ofertas?categoria=Construcción" className="hidden md:flex items-center gap-1 text-sm font-semibold text-[#BC1410] hover:underline">
              Ver todos <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {corralónProducts.map((product) => (
              <Link key={product.id} href={`/producto/${product.id}`} className="group">
                <div className="bg-[#f7f7f7] border border-border rounded overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative aspect-square overflow-hidden bg-white">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105 mix-blend-multiply p-4"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-semibold text-foreground line-clamp-2 min-h-[2.5rem] group-hover:text-[#BC1410] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-base font-bold text-[#0C0D0D] mt-1">{formatPrice(product.price)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── BANNER GAMAN VALORES ── */}
      <section
        className="relative py-20 text-white overflow-hidden"
        style={{ backgroundColor: "#0C0D0D" }}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-5 select-none pointer-events-none">
          <span className="gaman-heading text-[20rem] leading-none text-white">GD</span>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <p className="text-[#BC1410] text-xs font-bold uppercase tracking-widest mb-3">¿Por qué elegirnos?</p>
          <h2 className="gaman-heading text-5xl md:text-6xl text-white mb-4">Paciencia. Perseverancia.<br />Soluciones Completas.</h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto mb-8">
            Más de una década acompañando obras y hogares en el Alto Valle con calidad, asesoramiento y los mejores precios.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 px-7 py-3 font-bold text-white rounded border-2 border-[#BC1410] hover:bg-[#BC1410] transition-colors"
            >
              Contactanos
            </Link>
            <Link
              href="/sucursales"
              className="inline-flex items-center gap-2 px-7 py-3 font-bold text-[#0C0D0D] bg-white rounded hover:opacity-90 transition-opacity"
            >
              Ver Sucursales
            </Link>
          </div>
        </div>
      </section>

      {/* ── MARCAS ── */}
      <section className="bg-white py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <h3 className="text-center text-xs font-bold uppercase tracking-widest text-[#A09B9B] mb-8">Trabajamos con las mejores marcas</h3>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 grayscale opacity-50">
            <span className="gaman-heading text-3xl text-[#0C0D0D]">BOSCH</span>
            <span className="gaman-heading text-3xl text-[#0C0D0D]">MAKITA</span>
            <span className="gaman-heading text-3xl text-[#0C0D0D]">DEWALT</span>
            <span className="gaman-heading text-3xl text-[#0C0D0D]">STIHL</span>
            <span className="gaman-heading text-3xl text-[#0C0D0D]">LOMA NEGRA</span>
            <span className="gaman-heading text-3xl text-[#0C0D0D]">ALBA</span>
          </div>
        </div>
      </section>

      {/* ── ÚLTIMAS OFERTAS ── */}
      <section className="bg-[#f7f7f7] py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[#BC1410] text-xs font-bold uppercase tracking-widest mb-1">Liquidación</p>
              <h2 className="gaman-heading text-4xl md:text-5xl text-[#0C0D0D]">Últimas Ofertas</h2>
            </div>
            <Link href="/ofertas" className="hidden md:flex items-center gap-1 text-sm font-semibold text-[#BC1410] hover:underline">
              Ver todas <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {offerProducts.map((product) => (
              <Link key={product.id} href={`/producto/${product.id}`} className="group">
                <div className="bg-white border border-border rounded overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative aspect-square overflow-hidden bg-white">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105 mix-blend-multiply p-4"
                    />
                    <span
                      className="absolute top-2 left-2 text-white text-xs font-bold px-2 py-0.5 rounded"
                      style={{ backgroundColor: "#BC1410" }}
                    >
                      -{product.discount}%
                    </span>
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-semibold text-foreground line-clamp-2 min-h-[2.5rem] group-hover:text-[#BC1410] transition-colors">
                      {product.name}
                    </h3>
                    <div className="mt-1">
                      {product.originalPrice && (
                        <p className="text-xs text-[#A09B9B] line-through">{formatPrice(product.originalPrice)}</p>
                      )}
                      <p className="text-lg font-bold text-[#BC1410]">{formatPrice(product.price)}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── INSTAGRAM CTA ── */}
      <section className="py-12" style={{ backgroundColor: "#491817" }}>
        <div className="container mx-auto px-4 text-center">
          <p className="text-white/60 text-sm mb-1">Seguinos en Instagram</p>
          <h2 className="gaman-heading text-5xl text-white mb-4">@gamanneuquen</h2>
          <a
            href="https://www.instagram.com/gamanneuquen"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 font-bold text-white rounded border-2 border-white/40 hover:border-white transition-colors text-sm"
          >
            Seguir en Instagram
          </a>
        </div>
      </section>

    </div>
  );
}
