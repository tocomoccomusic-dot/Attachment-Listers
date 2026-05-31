import React from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface PromoBannerProps {
  title: string;
  description: string;
  image?: string;
  backgroundColor: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function PromoBanner({
  title,
  description,
  image,
  backgroundColor,
  ctaLabel,
  ctaHref,
}: PromoBannerProps) {
  return (
    <div className={`rounded-xl overflow-hidden ${backgroundColor} flex flex-col md:flex-row items-center`}>
      <div className="p-8 md:p-12 flex-1 text-white">
        <h3 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight text-white">{title}</h3>
        <p className="text-white/90 mb-6 text-lg max-w-md">{description}</p>
        {ctaLabel && ctaHref && (
          <Link href={ctaHref}>
            <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-foreground">
              {ctaLabel}
            </Button>
          </Link>
        )}
      </div>
      {image && (
        <div className="w-full md:w-2/5 h-48 md:h-full min-h-[200px] relative">
          <img 
            src={image} 
            alt={title}
            className="absolute inset-0 w-full h-full object-cover mix-blend-multiply"
          />
        </div>
      )}
    </div>
  );
}
