"use client";

import { SectionTitle } from "./ui/SectionTitle";
import { motion } from "framer-motion";

export function Products() {
  const products = ["Manzanas", "Peras", "Kiwi", "Uvas", "Arándanos"];

  return (
    <section id="productos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Nuestros Productos" direction="left" />
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {products.map((product, index) => (
            <motion.div 
              key={product}
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm hover:shadow-md p-4 text-center border border-gray-100 transition-all duration-300 hover:border-green-300 hover:-translate-y-2"
            >
              {/* Image Placeholder */}
              <div className="w-full h-32 bg-gray-200 rounded-md mb-4 flex items-center justify-center">
                <span className="text-gray-400 text-xs">Image Placeholder<br/>/public/images/fruits/</span>
              </div>
              
              <h3 className="font-semibold text-gray-800 text-lg">{product}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
