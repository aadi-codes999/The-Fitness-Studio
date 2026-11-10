import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Instagram, 
  Facebook, 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  Dumbbell,
  ArrowRight
} from 'lucide-react';
import { gymConfig, getWhatsAppLink } from '../config/gymConfig';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Update active section based on scroll position
      const sections = ['home', 'about', 'gallery', 'membership', 'contact'];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-studio-black/95 backdrop-blur-md border-b border-studio-border/80 shadow-2xl py-3.5'
          : 'bg-gradient-to-b from-black/90 via-black/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="The Fitness Studio Home"
          >
            <div className="w-10 h-10 rounded-sm bg-studio-red flex items-center justify-center transform group-hover:scale-105 transition-transform duration-200 shadow-red-sm">
              <Dumbbell className="w-6 h-6 text-white transform -rotate-45" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-heading tracking-wider text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-1.5">
                THE <span className="text-studio-red">FITNESS</span> STUDIO
              </span>
              <span className="text-[9px] uppercase tracking-[0.28em] text-studio-grey font-semibold">
                Hardcore Performance Club
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {gymConfig.navigation.map((item) => {
              const targetId = item.href.replace('#', '');
              const isActive = activeSection === targetId;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-sm uppercase tracking-wider font-semibold transition-colors duration-200 relative py-1 ${
                    isActive
                      ? 'text-studio-red'
                      : 'text-studio-grey hover:text-white'
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-studio-red"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action Icons & Direct Contacts */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Instagram */}
            <a
              href={gymConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="w-9 h-9 rounded-full bg-studio-charcoal border border-studio-border/60 flex items-center justify-center text-studio-grey hover:text-white hover:border-studio-red hover:bg-studio-red/10 transition-all duration-200"
            >
              <Instagram className="w-4 h-4" />
            </a>

            {/* Facebook */}
            <a
              href={gymConfig.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Page"
              className="w-9 h-9 rounded-full bg-studio-charcoal border border-studio-border/60 flex items-center justify-center text-studio-grey hover:text-white hover:border-studio-red hover:bg-studio-red/10 transition-all duration-200"
            >
              <Facebook className="w-4 h-4" />
            </a>

            {/* WhatsApp */}
            <a
              href={gymConfig.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Direct WhatsApp Message"
              className="w-9 h-9 rounded-full bg-studio-charcoal border border-studio-border/60 flex items-center justify-center text-studio-grey hover:text-white hover:border-studio-red hover:bg-studio-red/10 transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            {/* Phone */}
            <a
              href={gymConfig.socials.phone}
              aria-label="Call The Fitness Studio"
              className="w-9 h-9 rounded-full bg-studio-charcoal border border-studio-border/60 flex items-center justify-center text-studio-grey hover:text-white hover:border-studio-red hover:bg-studio-red/10 transition-all duration-200"
            >
              <Phone className="w-4 h-4" />
            </a>

            {/* Quick Join CTA button */}
            <a
              href={getWhatsAppLink("Hello! I want to join The Fitness Studio.")}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 hidden md:inline-flex items-center gap-2 bg-studio-red hover:bg-studio-red-dark text-white text-xs uppercase font-extrabold tracking-wider px-4 py-2.5 rounded-sm transition-all duration-200 shadow-red-sm hover:shadow-red-md"
            >
              <span>Join Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-sm bg-studio-charcoal text-white hover:text-studio-red focus:outline-none border border-studio-border"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-studio-black/98 border-b border-studio-border backdrop-blur-xl"
          >
            <div className="max-w-7xl mx-auto px-5 pt-3 pb-6 space-y-3">
              <nav className="flex flex-col space-y-2 pt-2">
                {gymConfig.navigation.map((item) => {
                  const targetId = item.href.replace('#', '');
                  const isActive = activeSection === targetId;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`px-3 py-2.5 text-base uppercase font-bold tracking-wider rounded-sm transition-colors flex items-center justify-between ${
                        isActive
                          ? 'bg-studio-red/15 text-studio-red border-l-4 border-studio-red'
                          : 'text-studio-grey hover:text-white hover:bg-studio-charcoal'
                      }`}
                    >
                      <span>{item.name}</span>
                      <ArrowRight className="w-4 h-4 opacity-70" />
                    </a>
                  );
                })}
              </nav>

              {/* Social and Contact Icons in Mobile Drawer */}
              <div className="pt-4 border-t border-studio-border/60">
                <p className="text-xs uppercase tracking-widest text-studio-grey font-semibold mb-3">
                  Connect Directly
                </p>
                <div className="grid grid-cols-4 gap-2">
                  <a
                    href={gymConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-3 rounded bg-studio-charcoal border border-studio-border text-studio-grey hover:text-white hover:border-studio-red"
                  >
                    <Instagram className="w-5 h-5 mb-1" />
                    <span className="text-[10px] uppercase font-bold">Insta</span>
                  </a>
                  <a
                    href={gymConfig.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-3 rounded bg-studio-charcoal border border-studio-border text-studio-grey hover:text-white hover:border-studio-red"
                  >
                    <Facebook className="w-5 h-5 mb-1" />
                    <span className="text-[10px] uppercase font-bold">FB</span>
                  </a>
                  <a
                    href={gymConfig.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-3 rounded bg-studio-charcoal border border-studio-border text-studio-grey hover:text-white hover:border-studio-red"
                  >
                    <MessageCircle className="w-5 h-5 mb-1" />
                    <span className="text-[10px] uppercase font-bold">WhatsApp</span>
                  </a>
                  <a
                    href={gymConfig.socials.phone}
                    className="flex flex-col items-center justify-center p-3 rounded bg-studio-charcoal border border-studio-border text-studio-grey hover:text-white hover:border-studio-red"
                  >
                    <Phone className="w-5 h-5 mb-1" />
                    <span className="text-[10px] uppercase font-bold">Call</span>
                  </a>
                </div>

                <div className="mt-4">
                  <a
                    href={getWhatsAppLink("Hello! I want to join The Fitness Studio.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-studio-red hover:bg-studio-red-dark text-white font-extrabold uppercase tracking-wider py-3 rounded-sm shadow-red-sm"
                  >
                    <span>JOIN NOW VIA WHATSAPP</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

