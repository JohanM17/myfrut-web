import React, { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`overflow-hidden rounded-xl bg-white shadow-md border border-gray-100 ${className}`}>
      {children}
    </div>
  );
}
