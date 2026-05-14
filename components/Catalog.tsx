"use client";

import { useState, useEffect } from "react";
import { SectionTitle } from "./ui/SectionTitle";
import { motion } from "framer-motion";
import { mockApi } from "@/lib/mockApi";

import Image from "next/image";

// Definimos la interfaz para nuestras frutas (Buena práctica en TypeScript)
interface Fruit {
  id: number;
  name: string;
  price: number;
  image: string;
}

export function Catalog() {
  const [fruits, setFruits] = useState<Fruit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Efecto para cargar los datos al montar el componente
  useEffect(() => {
    loadFruits();
  }, []);

  const loadFruits = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await mockApi.getFruits();
      setFruits(data);
    } catch (err: any) {
      setError(err.message || "Ocurrió un error inesperado");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="catalogo" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Catálogo de Frutas" direction="left" />
        
        <div className="mt-12 min-h-[400px] flex flex-col items-center justify-center">
          
          {/* ESTADO: CARGANDO */}
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="w-12 h-12 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" />
              <p className="text-gray-500 font-medium italic">Buscando las mejores frutas para ti...</p>
            </motion.div>
          )}

          {/* ESTADO: ERROR */}
          {!isLoading && error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }}
              className="text-center p-8 bg-red-50 rounded-2xl border border-red-100 max-w-md"
            >
              <p className="text-red-600 font-bold mb-4">¡Ups! {error}</p>
              <button 
                onClick={loadFruits}
                className="px-6 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors shadow-sm"
              >
                Reintentar conexión
              </button>
            </motion.div>
          )}

          {/* ESTADO: LISTA VACÍA */}
          {!isLoading && !error && fruits.length === 0 && (
            <p className="text-gray-400">No hay frutas disponibles en este momento.</p>
          )}

          {/* ESTADO: ÉXITO (GRID DE FRUTAS) */}
          {!isLoading && !error && fruits.length > 0 && (
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8 w-full">
              {fruits.map((fruit, idx) => (
                <motion.article 
                  key={fruit.id}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -60 : 60, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: false, amount: 0.1 }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 overflow-hidden text-center transition-shadow duration-300 group cursor-pointer flex flex-col"
                >
                  {/* Imagen de la fruta con Next.js Image */}
                  <div className="relative w-full h-48 bg-gray-50 overflow-hidden">
                    {fruit.image ? (
                      <Image
                        src={fruit.image}
                        alt={`Fotografía de ${fruit.name}`}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-gray-400 text-xs">Sin imagen</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-5 border-t border-gray-50 bg-white flex-grow flex flex-col justify-center">
                    <h3 className="font-bold text-gray-800 text-xl group-hover:text-green-600 transition-colors">
                      {fruit.name}
                    </h3>
                    <p className="text-green-600 font-medium mt-1">${fruit.price} / kg</p>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
