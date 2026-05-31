import React from "react";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

interface TitleBarProps {
  title: string;
  subtitle?: string;
  linkLabel?: string;
  linkHref?: string;
}

export function TitleBar({ title, subtitle, linkLabel, linkHref }: TitleBarProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-border gap-4">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground font-sans tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            {subtitle}
          </p>
        )}
      </div>
      
      {linkLabel && linkHref && (
        <Link href={linkHref} className="text-primary hover:text-primary/80 font-medium flex items-center gap-1 text-sm md:text-base group transition-colors">
          {linkLabel}
          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
