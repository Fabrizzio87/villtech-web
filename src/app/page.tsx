"use client"

import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import DetailedServices from "./sections/DetailedServices";
import SecurityRemote from "./sections/SecurityRemote";
import Products from "./sections/Products";
import WhyUs from "./sections/WhyUs";
import Gallery from "./sections/Gallery";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-green-500/30">
      <Navbar />
      <Hero />
      <DetailedServices />
      <SecurityRemote />
      <Products />
      <WhyUs />
      <Gallery />
      <Footer />
      
       <a 
        href="https://api.whatsapp.com/send?phone=541133579753&text=Hola%20VillTech!%20Vi%20tu%20web%20y%20necesito%20asistencia%20técnica." 
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
          className="fixed bottom-8 right-8 z-[9999] bg-[#25D366] hover:bg-green-400 p-4 rounded-full shadow-2xl shadow-green-500/40 transition-all duration-300 hover:scale-110 active:scale-95 border border-white/10"
        >
        <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
            alt="WhatsApp"
            className="w-8 h-8"
          />
        </a>
    </main>
  );
}