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
    <>
      <Navbar />
      <main className="flex-1 w-full bg-white">
        <Hero />
        <Products />
        <Benefits />
        <Catalog />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
