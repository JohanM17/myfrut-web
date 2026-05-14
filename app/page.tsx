"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Products } from "@/components/Products";
import { Benefits } from "@/components/Benefits";
import { Catalog } from "@/components/Catalog";
import { CTA } from "@/components/CTA";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ContactSidebar } from "@/components/ContactSidebar";

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <Hero onOpenContact={() => setIsContactOpen(true)} />
      <Products />
      <Benefits />
      <Catalog />
      <CTA />
      <Contact />
      <Footer />

      {/* Sidebar de contacto controlado por el estado global de la página */}
      <ContactSidebar 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />
    </main>
  );
}
