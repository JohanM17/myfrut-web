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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
      className="sticky top-0 bg-white shadow-sm z-50 flex flex-col w-full"
    >
      <div className="h-[80px] lg:h-[115px] max-w-7xl mx-auto px-4 sm:px-6 w-full flex items-center justify-between">
        
        {/* Left side: Logo */}
        <div className="relative w-[150px] sm:w-[200px] lg:w-[420px] h-[50px] sm:h-[60px] lg:h-[100px] flex items-center justify-center lg:-ml-32">
          <Image
            src="/images/logo/Logo_MayFrut-SF.png"
            alt="MayFrut Logo"
            fill
            priority
            className="object-contain object-left"
          />
        </div>

        {/* Center: Nav links (Desktop) */}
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

        {/* Right side: Button & Hamburger Menu */}
        <div className="flex items-center gap-3">
          <a href="#contacto" className="hidden sm:flex bg-gradient-to-t from-emerald-950 via-green-800 to-green-500 hover:from-green-900 hover:via-green-700 hover:to-green-400 text-white rounded-xl px-4 py-2 text-sm sm:px-6 sm:py-3 lg:px-8 lg:py-4 lg:text-xl font-black transition-all duration-300 items-center gap-2 shadow-[0_10px_20px_rgba(0,0,0,0.5)] hover:-translate-y-1 ring-2 ring-green-900/50 whitespace-nowrap">
            WhatsApp
          </a>
          
          {/* Hamburger button */}
          <button 
            className="lg:hidden p-2 text-green-800 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <motion.nav 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="lg:hidden bg-white border-t border-gray-100 shadow-md absolute top-full w-full left-0 flex flex-col px-6 py-4 gap-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => {
                setActiveSection(link.id);
                setIsMobileMenuOpen(false);
              }}
              className={`text-lg font-bold py-2 border-b border-gray-50 ${
                activeSection === link.id ? "text-green-600" : "text-gray-600"
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contacto" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-2 bg-green-600 text-white text-center rounded-xl py-3 font-bold shadow-md"
          >
            WhatsApp
          </a>
        </motion.nav>
      )}
    </motion.header>
  );
}
