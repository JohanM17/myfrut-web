import React, { ReactNode } from "react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionTitle({ title, subtitle, className = "" }: SectionTitleProps) {
  return (
    <div className={`text-center space-y-2 mb-10 ${className}`}>
      <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl text-primary">
        {title}
      </h2>
      {subtitle && <p className="text-lg text-neutral">{subtitle}</p>}
    </div>
  );
}
