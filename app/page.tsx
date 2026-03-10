import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Products } from "@/components/Products";
import { Benefits } from "@/components/Benefits";
import { Catalog } from "@/components/Catalog";
import { CTA } from "@/components/CTA";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <Products />
      <Benefits />
      <Catalog />
      <CTA />
      <Contact />
      <Footer />
    </div>
  );
}
