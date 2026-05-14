"use client";

import Image from "next/image";
import { Poppins } from "next/font/google";
import { motion } from "framer-motion";

const poppins = Poppins({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
});

interface HeroProps {
  onOpenContact: () => void;
}

export function Hero({ onOpenContact }: HeroProps) {
  return (
    <section id="inicio" className="min-h-[650px] lg:min-h-[700px] py-20 flex items-center relative bg-green-50 overflow-hidden">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/fondos/Fondo-Header-Frutas.png"
          alt="MayFrut Frutas Frescas"
          fill
          priority
          className="object-fill"
        />
      </div>

      {/* MASCOT ABSOLUTE LAYER - Animated from below every time it's in view */}
      <motion.div 
        initial={{ y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.8, delay: 0.1, type: "spring", stiffness: 50 }}
        className="hidden md:block absolute bottom-0 right-[-5%] md:right-[0%] lg:right-[-10%] w-[500px] md:w-[750px] lg:w-[1000px] h-[600px] lg:h-[1050px] z-10 pointer-events-none"
      >
        <Image
          src="/images/mascot/Mascota-Tucan.png"
          alt="Mascota Tucán MayFrut"
          fill
          priority
          className="object-contain object-bottom drop-shadow-2xl pointer-events-auto"
          quality={100}
        />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-20">
        
        {/* LEFT SIDE CONTENT - Animated every time it's in view */}
        <motion.div 
          initial={{ x: -40, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`mx-auto lg:mx-0 w-full lg:w-[850px] flex flex-col items-center text-center ${poppins.className}`}
        >
          {/* Main Headline H1 - Typewriter Effect */}
          <motion.h1 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            variants={{
              hidden: { opacity: 1 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.03, delayChildren: 0.1 }
              }
            }}
            className="text-4xl sm:text-5xl lg:text-[4.2rem] font-bold text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.6)] lg:whitespace-nowrap leading-tight tracking-tighter"
          >
            <span className="inline-block">
              {"Frutas".split("").map((char, index) => (
                <motion.span key={`w1-${index}`} className="inline-block" variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>{char}</motion.span>
              ))}
            </span>
            <span className="inline-block whitespace-pre">{" "}</span>
            <span className="inline-block">
              {"frescas".split("").map((char, index) => (
                <motion.span key={`w2-${index}`} className="inline-block" variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>{char}</motion.span>
              ))}
            </span>
            <span className="inline-block whitespace-pre">{" "}</span>
            <motion.span 
              variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
              className="text-3xl lg:text-5xl font-normal opacity-90 align-baseline inline-block"
            >
              e
            </motion.span>
            <span className="inline-block whitespace-pre">{" "}</span>
            <span className="inline-block">
              {"importadas".split("").map((char, index) => (
                <motion.span key={`w4-${index}`} className="inline-block" variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>{char}</motion.span>
              ))}
            </span>
          </motion.h1>
          
          {/* Secondary Headline H2 */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white mt-2 drop-shadow-[0_4px_4px_rgba(0,0,0,0.6)]">
            para tiendas y distribuidores
          </h2>
          
          {/* Supporting paragraph */}
          <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white mt-8 drop-shadow-[0_4px_6px_rgba(0,0,0,0.8)] tracking-wide">
            Calidad garantizada y atención directa por WhatsApp
          </p>
          
          <div className="mt-8 lg:mt-10">
            <button 
              onClick={onOpenContact}
              className="bg-gradient-to-t from-emerald-950 via-green-800 to-green-500 hover:from-green-900 hover:via-green-700 hover:to-green-400 text-white px-6 py-4 lg:px-10 lg:py-5 rounded-xl text-lg lg:text-3xl font-black shadow-[0_15px_30px_rgba(0,0,0,0.6)] hover:-translate-y-2 transition-all duration-300 ring-2 ring-green-900/50"
            >
              Consultar productos
            </button>
          </div>
          
          <div className="mt-12">
            <span className="font-serif italic text-3xl md:text-4xl text-white font-semibold drop-shadow-[0_4px_4px_rgba(0,0,0,0.6)]">
              Siempre contigo
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
