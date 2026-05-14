"use client";

import { SectionTitle } from "./ui/SectionTitle";
import { motion } from "framer-motion";

export function Catalog() {
  const catalogFruits = [
    "Manzana Roja", "Pera", "Kiwi", "Uvas", "Arándanos", "Mandarina"
  ];

  return (
    <section id="catalogo" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Catálogo de Frutas" direction="left" />
        
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
          {catalogFruits.map((fruit, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -60 : 60, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 overflow-hidden text-center transition-shadow duration-300 group cursor-pointer"
            >
              {/* Image Placeholder */}
              <div className="w-full h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
                <span className="text-gray-400 text-xs px-2 group-hover:scale-110 transition-transform duration-500">
                  Image<br/>/public/images/fruits/
                </span>
              </div>
              
              <div className="p-5 border-t border-gray-50 bg-white">
                <h3 className="font-bold text-gray-800 text-xl group-hover:text-green-600 transition-colors">{fruit}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
