import React, { useState } from "react";
import { Link } from "wouter";
import { SlidersHorizontal, ShoppingCart, ChevronRight } from "lucide-react";
import { products, categories } from "@/data/mockData";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(price);

export function Ofertas() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [sortBy, setSortBy] = useState<string>("destacados");

  const allCategories = ["Todos", ...categories.map((c) => c.label)];

  const filtered = products
    .filter((p) => selectedCategory === "Todos" || p.category === selectedCategory)
    .sort((a, b) => {
      if (sortBy === "precio-asc") return a.price - b.price;
      if (sortBy === "precio-desc") return b.price - a.price;
      if (sortBy === "descuento") return (b.discount ?? 0) - (a.discount ?? 0);
      return 0;
    });

  return (
    <div>
      {/* Page header */}
      <div style={{ backgroundColor: "#0C0D0D" }} className="py-10 px-4">
        <div className="container mx-auto">
          <p className="text-[#BC1410] text-xs font-bold uppercase tracking-widest mb-1">Catálogo</p>
          <h1 className="gaman-heading text-5xl md:text-6xl text-white">Ofertas</h1>
          <nav className="flex items-center gap-2 text-white/50 text-sm mt-2">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <ChevronRight size={14} />
            <span className="text-white">Ofertas</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-border">
          <div className="flex items-center gap-2 flex-wrap">
            <SlidersHorizontal size={16} className="text-[#BC1410]" />
            <span className="text-sm font-semibold text-foreground/70 mr-2">Categoría:</span>
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className="px-3 py-1 text-sm font-semibold rounded border transition-colors"
                style={
                  selectedCategory === cat
                    ? { backgroundColor: "#BC1410", borderColor: "#BC1410", color: "#fff" }
                    : { backgroundColor: "transparent", borderColor: "#d1d5db", color: "#374151" }
                }
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-foreground/60">Ordenar:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border border-border rounded px-2 py-1 bg-white text-foreground"
            >
              <option value="destacados">Destacados</option>
              <option value="precio-asc">Menor precio</option>
              <option value="precio-desc">Mayor precio</option>
              <option value="descuento">Mayor descuento</option>
            </select>
          </div>
        </div>

        <p className="text-sm text-foreground/60 mb-6">{filtered.length} producto{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""}</p>

        {/* Products grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((product) => (
            <Link key={product.id} href={`/producto/${product.id}`} className="group">
              <div className="bg-white border border-border rounded overflow-hidden hover:shadow-md transition-shadow h-full flex flex-col">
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
                  <span className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded">
                    {product.category}
                  </span>
                </div>
                <div className="p-3 flex flex-col flex-1">
                  <h3 className="text-sm font-semibold text-foreground line-clamp-2 flex-1 group-hover:text-[#BC1410] transition-colors">
                    {product.name}
                  </h3>
                  <div className="mt-2">
                    {product.originalPrice && (
                      <p className="text-xs text-[#A09B9B] line-through">{formatPrice(product.originalPrice)}</p>
                    )}
                    <p className="text-lg font-bold" style={{ color: product.isOffer ? "#BC1410" : "#0C0D0D" }}>
                      {formatPrice(product.price)}
                    </p>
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
    </div>
  );
}
