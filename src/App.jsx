import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from './config/gymConfig';

export default function App() {
  return (
    <div className="min-h-screen bg-studio-black text-white selection:bg-studio-red selection:text-white relative">
      {/* Primary Navigation Bar */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        {/* Section 4: Cinematic Hero */}
        <Hero />

        {/* Section 5: About & Core Mindset */}
        <About />

        {/* Section 6: Gym Gallery */}
        <Gallery />

        {/* Section 7: Membership Pricing */}
        <Pricing />

        {/* Section 8: Contact Section */}
        <Contact />
      </main>

      {/* Section 9: Footer */}
      <Footer />

      {/* Floating Fast WhatsApp Badge (bottom right) */}
      <a
        href={getWhatsAppLink("Hello! I am inquiring about The Fitness Studio.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group border-2 border-white/20"
      >
        <MessageCircle className="w-7 h-7 fill-white" />
        <span className="absolute right-full mr-3 bg-studio-charcoal text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-sm border border-studio-border whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-200 shadow-xl">
          Chat With Us
        </span>
      </a>
    </div>
  );
}

