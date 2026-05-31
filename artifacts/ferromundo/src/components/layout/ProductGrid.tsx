import React from "react";
import { Link } from "wouter";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/data/mockData";

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4 | 6;
}

export function ProductGrid({ products, columns = 4 }: ProductGridProps) {
  const gridClasses = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
    6: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6",
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className={`grid gap-6 ${gridClasses[columns]}`}>
      {products.map((product) => (
        <Card key={product.id} className="group overflow-hidden border-border hover:border-primary/50 transition-all hover:shadow-md bg-card">
          <Link href={`/producto/${product.id}`} className="block relative aspect-square overflow-hidden bg-white">
            <img 
              src={product.image} 
              alt={product.name}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105 mix-blend-multiply p-4"
            />
            <div className="absolute top-3 left-3">
              <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20 shadow-none font-semibold">
                {product.category}
              </Badge>
            </div>
          </Link>
          <CardContent className="p-4 flex flex-col gap-2">
            <Link href={`/producto/${product.id}`}>
              <h3 className="font-medium text-foreground line-clamp-2 hover:text-primary transition-colors min-h-[3rem]">
                {product.name}
              </h3>
            </Link>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xl font-bold text-foreground">
                {formatPrice(product.price)}
              </span>
            </div>
          </CardContent>
          <CardFooter className="p-4 pt-0">
            <Button className="w-full font-semibold group/btn overflow-hidden relative">
              <span className="flex items-center justify-center gap-2 relative z-10 transition-transform group-hover/btn:-translate-y-10">
                <ShoppingCart className="w-4 h-4" />
                Añadir al carrito
              </span>
              <span className="absolute inset-0 flex items-center justify-center gap-2 translate-y-10 group-hover/btn:translate-y-0 transition-transform text-white bg-primary">
                Añadido
              </span>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
