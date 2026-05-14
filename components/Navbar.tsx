"use client";

import Image from "next/image";
import { Poppins } from "next/font/google";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const poppins = Poppins({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
});

export function Navbar() {
  const [activeSection, setActiveSection] = useState("inicio");

  // Efecto para detectar en qué sección de la landing estamos al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["inicio", "productos", "contacto"];
      const scrollY = window.scrollY;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollY >= offsetTop - 150 && scrollY < offsetTop + offsetHeight - 150) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "#inicio", id: "inicio" },
    { name: "Productos", href: "#productos", id: "productos" },
    { name: "Contacto", href: "#contacto", id: "contacto" },
  ];

  return (
    <motion.header 
      initial={{ y: -120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="sticky top-0 bg-white shadow-sm z-50 h-[115px] flex items-center w-full"
    >
      <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
        
        {/* Left side: Logo */}
        <div className="relative w-[420px] h-[100px] flex items-center justify-center -ml-32">
          <Image
            src="/images/logo/Logo_MayFrut-SF.png"
            alt="MayFrut Logo"
            fill
            priority
            className="object-contain object-left"
          />
        </div>

        {/* Center: Nav links - Agrandados, separados y con fuente Poppins */}
        <nav className={`hidden lg:flex gap-14 items-center mt-2 ${poppins.className}`}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setActiveSection(link.id)}
              className={`relative text-xl font-bold transition-colors group ${
                activeSection === link.id ? "text-green-600" : "text-gray-500"
              }`}
            >
              {link.name}
              
              {/* Línea animada de subrayado */}
              <span 
                className={`absolute -bottom-2 left-0 w-full h-[3px] bg-green-500 rounded-full transition-transform duration-300 origin-left ${
                  activeSection === link.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Right side: Button */}
        <div>
          <a href="#contacto" className="bg-gradient-to-t from-emerald-950 via-green-800 to-green-500 hover:from-green-900 hover:via-green-700 hover:to-green-400 text-white rounded-xl px-8 py-4 text-xl font-black transition-all duration-300 flex items-center gap-2 shadow-[0_10px_20px_rgba(0,0,0,0.5)] hover:-translate-y-1 ring-2 ring-green-900/50">
            WhatsApp
          </a>
        </div>
        
      </div>
    </motion.header>
  );
}
