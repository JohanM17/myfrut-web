"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Contact() {
  return (
    <section className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12 items-center bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 max-w-5xl mx-auto"
        >
          
          {/* LEFT SIDE: Map Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative h-[250px] bg-gray-200 rounded-xl flex items-center justify-center border border-gray-300 shadow-inner overflow-hidden"
          >
            <Image 
              src="/images/maps/maps_cali.png"
              alt="Ubicación en Cali"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>

          {/* RIGHT SIDE: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-gray-800">Cali - Colombia</h2>
            <div className="h-[1px] w-full bg-gray-200 my-4" />
            
            {/* WhatsApp */}
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold group-hover:bg-green-600 transition-colors shadow">
                Wa
              </div>
              <div>
                <p className="text-gray-500 text-sm font-medium">Escríbenos al</p>
                <p className="font-bold text-xl text-gray-800">+57 XXX XXX XXXX</p>
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-4 pt-2">
              <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-white font-bold shadow">
                @
              </div>
              <div className="space-y-1">
                <p className="text-gray-500 text-sm font-medium">Síguenos en</p>
                <div className="flex gap-2">
                  <div className="w-6 h-6 bg-gray-300 rounded-full" />
                  <div className="w-6 h-6 bg-gray-300 rounded-full" />
                </div>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
