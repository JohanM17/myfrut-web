"use client";

import { useState, useEffect } from "react";
import { SectionTitle } from "./ui/SectionTitle";
import { motion } from "framer-motion";
import { mockApi } from "@/lib/mockApi";

import Image from "next/image";

interface Product {
  id: number;
  name: string;
  image: string;
}

export function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const data = await mockApi.getFruits();
        // Solo mostramos los primeros 5 como "destacados"
        setProducts(data.slice(0, 5));
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <section id="productos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Nuestros Productos" direction="left" />
        
        <div className="mt-12 min-h-[200px] flex items-center justify-center">
          {isLoading && (
            <div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin" />
          )}

          {error && !isLoading && (
            <p className="text-red-500 text-sm">Error al cargar productos.</p>
          )}

          {!isLoading && !error && products.length === 0 && (
            <p className="text-gray-400 text-sm italic">No hay productos destacados por ahora.</p>
          )}

          {!isLoading && !error && products.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 w-full">
              {products.map((product, index) => (
                <motion.article 
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.8, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md p-4 text-center border border-gray-100 transition-all duration-300 hover:border-green-300 hover:-translate-y-2 group overflow-hidden"
                >
                  {/* Imagen del producto */}
                  <div className="relative w-full h-32 bg-gray-50 rounded-md mb-4 flex items-center justify-center overflow-hidden">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={`Producto ${product.name}`}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="(max-width: 768px) 50vw, 20vw"
                      />
                    ) : (
                      <span className="text-gray-400 text-[10px]">Sin imagen</span>
                    )}
                  </div>
                  
                  <h3 className="font-semibold text-gray-800 text-lg group-hover:text-green-600 transition-colors">{product.name}</h3>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
