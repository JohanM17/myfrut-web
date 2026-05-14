"use client";

import { motion } from "framer-motion";

export function CTA() {
  return (
    <section id="contacto" className="py-24 bg-gradient-to-r from-green-700 to-green-600 relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-6 relative z-10 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-md">
          ¿Necesita fruta para su negocio?
        </h2>
        <p className="text-xl md:text-2xl text-green-100 mb-10 font-medium">
          Haga su pedido fácil por WhatsApp
        </p>
        <button className="bg-gradient-to-t from-emerald-950 via-green-800 to-green-500 hover:from-green-900 hover:via-green-700 hover:to-green-400 text-white px-12 py-5 rounded-2xl text-2xl font-black shadow-[0_15px_30px_rgba(0,0,0,0.5)] hover:-translate-y-2 transition-all duration-300 ring-2 ring-green-900/50">
          Pedir por WhatsApp
        </button>
      </motion.div>
    </section>
  );
}
