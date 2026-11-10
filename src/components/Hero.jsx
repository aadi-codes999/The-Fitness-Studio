import React from 'react';
import { motion } from 'framer-motion';
import { Flame, ArrowRight, ShieldCheck, ChevronDown, Trophy, Zap } from 'lucide-react';
import { gymConfig, getWhatsAppLink } from '../config/gymConfig';
import heroBodybuilder from '../assets/images/hero-bodybuilder.png';
import heroBodybuilderAlt from '../assets/images/hero-bodybuilder-2.png';

export default function Hero() {
  const scrollToPricing = (e) => {
    e.preventDefault();
    const pricingEl = document.getElementById('membership');
    if (pricingEl) {
      const navOffset = 70;
      const elementPosition = pricingEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-studio-black overflow-hidden pt-24 pb-12 lg:py-0"
    >
      {/* Background Ambience & Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)`,
            backgroundSize: '28px 28px'
          }}
        />

        {/* Dramatic Red Radial Glow behind athlete */}
        <div className="absolute top-1/4 right-0 lg:right-1/10 w-[350px] sm:w-[550px] lg:w-[700px] h-[350px] sm:h-[550px] lg:h-[700px] bg-studio-red/15 rounded-full blur-[140px] -z-10" />

        {/* Ambient Charcoal Depth on bottom */}
        <div className="absolute -bottom-32 left-1/4 w-[500px] h-[300px] bg-studio-charcoal/80 rounded-full blur-[120px] -z-10" />

        {/* Vignette gradients to ensure smooth bleed into black */}
        <div className="absolute inset-0 bg-gradient-to-t from-studio-black via-transparent to-studio-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-studio-black via-transparent to-transparent lg:w-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center min-h-[calc(100vh-6rem)]">
          
          {/* LEFT COLUMN: HERO TEXT */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left pt-6 lg:pt-0">
            {/* Main Cinematic Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading text-6xl sm:text-7xl md:text-8xl xl:text-9xl font-black uppercase tracking-tight leading-[0.92] text-white"
            >
              <span>YOUR</span> <span className="text-studio-white">BODY.</span>
              <br />
              <span>YOUR</span> <span className="text-studio-red drop-shadow-[0_0_35px_rgba(229,9,20,0.6)]">LIMITS.</span>
              <br />
              <span>YOUR</span> <span className="text-studio-red drop-shadow-[0_0_35px_rgba(229,9,20,0.6)]">BATTLE.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg md:text-xl text-studio-grey max-w-xl font-medium leading-relaxed"
            >
              {gymConfig.brand.description}
            </motion.p>

            {/* Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 max-w-md sm:max-w-none"
            >
              {/* JOIN NOW Button (Opens WhatsApp) */}
              <a
                href={getWhatsAppLink("Hello! I want to join The Fitness Studio.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-studio-red hover:bg-studio-red-dark text-white font-extrabold text-base uppercase tracking-wider rounded-sm transition-all duration-300 shadow-red-md hover:shadow-red-lg transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>JOIN NOW</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* EXPLORE MEMBERSHIPS Button (Scrolls to Pricing) */}
              <button
                onClick={scrollToPricing}
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-studio-charcoal/90 hover:bg-studio-charcoal text-white font-extrabold text-base uppercase tracking-wider rounded-sm border border-studio-border hover:border-studio-red transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>EXPLORE MEMBERSHIPS</span>
                <ChevronDown className="w-5 h-5 text-studio-red group-hover:translate-y-0.5 transition-transform" />
              </button>
            </motion.div>

            {/* Quick Value Metrics Ribbon */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-12 pt-8 border-t border-studio-border/60 grid grid-cols-3 gap-4 max-w-lg"
            >
              <div>
                <div className="font-heading text-3xl sm:text-4xl text-white font-bold flex items-center gap-1">
                  5,000<span className="text-studio-red text-2xl">+</span>
                </div>
                <div className="text-[11px] sm:text-xs uppercase tracking-wider text-studio-grey font-semibold mt-0.5">
                  SQ FT HEAVY ZONE
                </div>
              </div>

              <div>
                <div className="font-heading text-3xl sm:text-4xl text-white font-bold flex items-center gap-1">
                  100<span className="text-studio-red text-2xl">%</span>
                </div>
                <div className="text-[11px] sm:text-xs uppercase tracking-wider text-studio-grey font-semibold mt-0.5">
                  COMMERCIAL STEEL
                </div>
              </div>

              <div>
                <div className="font-heading text-3xl sm:text-4xl text-white font-bold flex items-center gap-1">
                  7<span className="text-studio-red text-2xl">DAYS</span>
                </div>
                <div className="text-[11px] sm:text-xs uppercase tracking-wider text-studio-grey font-semibold mt-0.5">
                  OPEN 5 AM - 11 PM
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: LARGE BODYBUILDER HERO IMAGE */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end mt-4 lg:mt-0">
            {/* Athlete Graphic Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full max-w-[480px] lg:max-w-[560px] flex justify-center items-end"
            >
              {/* Backlight halo behind athlete */}
              <div className="absolute inset-0 bg-radial-gradient from-studio-red/30 via-studio-red/5 to-transparent rounded-full filter blur-2xl transform scale-90 pointer-events-none" />

              {/* Hero Image */}
              <div className="relative w-full flex justify-center items-end">
                <img
                  src={heroBodybuilder}
                  alt="Elite Muscular Bodybuilder at The Fitness Studio"
                  className="w-full h-auto max-h-[580px] sm:max-h-[680px] lg:max-h-[780px] object-contain object-bottom filter contrast-110 drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] select-none"
                  loading="eager"
                  onError={(e) => {
                    // Fallback to secondary asset if any error
                    if (e.target.src !== heroBodybuilderAlt) {
                      e.target.src = heroBodybuilderAlt;
                    }
                  }}
                />

                {/* Dark Gradient Blending - Bottom Feather */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-studio-black via-studio-black/70 to-transparent pointer-events-none" />
                {/* Left Feather for desktop blending */}
                <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-studio-black to-transparent pointer-events-none" />
                {/* Right Feather */}
                <div className="hidden lg:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-studio-black to-transparent pointer-events-none" />
              </div>

              {/* Floating Performance Tag */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.5 }}
                className="absolute -bottom-2 -left-2 sm:left-4 bg-studio-charcoal/95 border border-studio-border/90 backdrop-blur-md px-4 py-3 rounded-sm shadow-2xl flex items-center gap-3 z-20"
              >
                <div className="w-10 h-10 rounded-sm bg-studio-red/20 border border-studio-red flex items-center justify-center text-studio-red">
                  <Flame className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <div className="text-xs uppercase font-extrabold tracking-wider text-white">
                    RAW HYPERTROPHY
                  </div>
                  <div className="text-[10px] text-studio-grey tracking-wide uppercase font-semibold">
                    Uncompromising Standards
                  </div>
                </div>
              </motion.div>

              {/* Floating Shield Tag Top Right */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.6 }}
                className="hidden sm:flex absolute top-12 right-0 bg-studio-charcoal/95 border border-studio-border/90 backdrop-blur-md px-3.5 py-2 rounded-sm shadow-2xl items-center gap-2.5 z-20"
              >
                <Trophy className="w-4 h-4 text-studio-red" />
                <span className="text-[11px] uppercase font-bold tracking-wider text-white">
                  Championship Caliber
                </span>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

