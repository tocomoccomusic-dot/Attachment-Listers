import React from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface HeroBannerProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  backgroundImage?: string;
  backgroundColor?: string;
}

export function HeroBanner({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  backgroundImage,
  backgroundColor = "bg-primary",
}: HeroBannerProps) {
  return (
    <div
      className={`relative w-full h-[400px] md:h-[500px] flex items-center overflow-hidden ${
        !backgroundImage ? backgroundColor : ""
      }`}
      style={
        backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      {/* Overlay to ensure text readability if there's a background image */}
      {backgroundImage && (
        <div className="absolute inset-0 bg-black/50 z-0"></div>
      )}
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-sans tracking-tight mb-4 text-white">
            {title}
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90">
            {subtitle}
          </p>
          <Link href={ctaHref}>
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold text-lg px-8">
              {ctaLabel}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
