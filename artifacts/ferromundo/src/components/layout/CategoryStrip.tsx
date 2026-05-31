import React from "react";
import { Link } from "wouter";
import * as LucideIcons from "lucide-react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

interface Category {
  id?: string;
  label: string;
  icon?: string;
}

interface CategoryStripProps {
  categories: Category[];
}

export function CategoryStrip({ categories }: CategoryStripProps) {
  return (
    <div className="w-full border-y border-border bg-card">
      <div className="container mx-auto px-4">
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex w-max space-x-2 py-4 items-center">
            {categories.map((category, index) => {
              // Dynamically get the icon component if it exists
              const IconComponent = category.icon 
                ? (LucideIcons as any)[category.icon] 
                : null;

              return (
                <Link 
                  key={category.id || index} 
                  href={`/categoria/${category.label.toLowerCase()}`}
                  className="flex flex-col items-center justify-center gap-2 min-w-[100px] p-3 rounded-lg hover:bg-muted transition-colors group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {IconComponent ? <IconComponent size={24} /> : <LucideIcons.Wrench size={24} />}
                  </div>
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                    {category.label}
                  </span>
                </Link>
              );
            })}
          </div>
          <ScrollBar orientation="horizontal" className="invisible" />
        </ScrollArea>
      </div>
    </div>
  );
}
