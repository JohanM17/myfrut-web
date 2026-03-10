import React from "react";

interface SectionTitleProps {
  title: string;
}

export function SectionTitle({ title }: SectionTitleProps) {
  return (
    <div className="flex items-center justify-center gap-4 mb-12">
      <div className="h-[1px] w-12 md:w-24 bg-gray-300"></div>
      <h2 className="text-3xl font-semibold text-gray-800 text-center text-balance">
        {title}
      </h2>
      <div className="h-[1px] w-12 md:w-24 bg-gray-300"></div>
    </div>
  );
}
