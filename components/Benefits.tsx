"use client";

import { SectionTitle } from "./ui/SectionTitle";
import { motion } from "framer-motion";

export function Benefits() {
  const benefits = [
    { label: "Fruta Seleccionada" },
    { label: "Calidad Garantizada" },
    { label: "Distribución a Tiendas" },
    { label: "Atención Rápida" }
  ];

  return (
    <section id="beneficios" className="py-24 bg-green-50/50 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionTitle title="¿Por qué elegir MayFrut?" direction="right" />
        
        <div className="grid md:grid-cols-4 gap-8 mt-12">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15, type: "spring", stiffness: 100 }}
              className="flex flex-col items-center text-center group"
            >
              {/* Icon Placeholder */}
              <div className="w-20 h-20 rounded-full bg-green-200 border-4 border-white shadow-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                 <span className="text-green-700 font-bold text-2xl">✓</span>
              </div>
              
              <h3 className="font-bold text-gray-800 text-xl whitespace-pre-wrap">
                {benefit.label.replace(" ", "\n")}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
