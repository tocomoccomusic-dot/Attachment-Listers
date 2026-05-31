import React from "react";
import { useRoute, Link } from "wouter";
import { ChevronRight, ShoppingCart, ArrowLeft, Check, Truck, Shield, CreditCard } from "lucide-react";
import { products } from "@/data/mockData";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(price);

export function ProductDetail() {
  const [, params] = useRoute("/producto/:id");
  const product = products.find((p) => p.id === params?.id) || products[0];

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ backgroundColor: "#0C0D0D" }} className="py-4 px-4">
        <div className="container mx-auto">
          <nav className="flex items-center gap-2 text-white/50 text-sm">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <ChevronRight size={14} />
            <Link href="/ofertas" className="hover:text-white transition-colors">Catálogo</Link>
            <ChevronRight size={14} />
            <span className="text-white truncate max-w-xs">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        <Link href="/ofertas" className="inline-flex items-center gap-1 text-sm text-foreground/60 hover:text-[#BC1410] transition-colors mb-6">
          <ArrowLeft size={14} /> Volver al catálogo
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
          {/* Image */}
          <div className="bg-white border border-border rounded overflow-hidden">
            <div className="aspect-square p-8">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
            {product.isOffer && (
              <div
                className="text-center py-2 text-white text-sm font-bold"
                style={{ backgroundColor: "#BC1410" }}
              >
                ¡OFERTA! {product.discount}% de descuento
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <span className="inline-block text-xs font-bold text-[#BC1410] border border-[#BC1410] rounded px-2 py-0.5 mb-3">
              {product.category}
            </span>
            <h1 className="gaman-heading text-4xl md:text-5xl text-[#0C0D0D] leading-tight mb-5">{product.name}</h1>

            <div className="mb-5">
              {product.originalPrice && (
                <p className="text-sm text-[#A09B9B] line-through mb-0.5">{formatPrice(product.originalPrice)}</p>
              )}
              <p className="text-4xl font-extrabold" style={{ color: product.isOffer ? "#BC1410" : "#0C0D0D" }}>
                {formatPrice(product.price)}
              </p>
              <p className="text-xs text-foreground/50 mt-1">Precio en efectivo / transferencia · IVA incluido</p>
            </div>

            <p className="text-sm text-foreground/70 leading-relaxed mb-7">{product.description}</p>

            <div className="space-y-2 mb-7">
              {[
                { icon: Truck, text: "Envío al Alto Valle disponible" },
                { icon: Shield, text: "Garantía de fábrica" },
                { icon: CreditCard, text: "Cuotas con Macro, BPN, Galicia y más" },
                { icon: Check, text: "Stock disponible en sucursal" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-foreground/70">
                  <Check size={15} className="text-[#BC1410] shrink-0" />
                  {text}
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                className="flex-1 flex items-center justify-center gap-2 py-3.5 font-bold text-white rounded transition-opacity hover:opacity-90 text-base"
                style={{ backgroundColor: "#BC1410" }}
              >
                <ShoppingCart size={18} /> Agregar al carrito
              </button>
              <a
                href={`https://wa.me/5492994470000?text=Hola,%20quiero%20consultar%20por:%20${encodeURIComponent(product.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3.5 font-bold text-white rounded transition-opacity hover:opacity-90 text-base"
                style={{ backgroundColor: "#25D366" }}
              >
                <svg className="h-5 w-5 fill-white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div>
            <h2 className="gaman-heading text-3xl text-[#0C0D0D] mb-6">Productos relacionados</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p) => (
                <Link key={p.id} href={`/producto/${p.id}`} className="group">
                  <div className="bg-white border border-border rounded overflow-hidden hover:shadow-md transition-shadow">
                    <div className="aspect-square overflow-hidden bg-white">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105 mix-blend-multiply p-4"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="text-sm font-semibold line-clamp-2 group-hover:text-[#BC1410] transition-colors">{p.name}</h3>
                      <p className="text-base font-bold text-[#0C0D0D] mt-1">{formatPrice(p.price)}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
