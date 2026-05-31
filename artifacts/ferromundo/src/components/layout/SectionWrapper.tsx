import React, { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

export function SectionWrapper({ children, className, containerClassName }: SectionWrapperProps) {
  return (
    <section className={cn("py-12 md:py-16 w-full", className)}>
      <div className={cn("container mx-auto px-4 md:px-6", containerClassName)}>
        {children}
      </div>
    </section>
  );
}
