import React from "react";
import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  direction?: "left" | "right";
}

export function SectionTitle({ title, direction = "left" }: SectionTitleProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: direction === "left" ? -100 : 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0.5 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex items-center justify-center gap-4 mb-12"
    >
      <div className="h-[2px] w-12 md:w-24 bg-green-500"></div>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center text-balance uppercase tracking-widest">
        {title}
      </h2>
      <div className="h-[2px] w-12 md:w-24 bg-green-500"></div>
    </motion.div>
  );
}
