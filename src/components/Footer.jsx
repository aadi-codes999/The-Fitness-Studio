import React from 'react';
import { 
  Dumbbell, 
  Instagram, 
  Facebook, 
  MessageCircle, 
  Phone, 
  MapPin, 
  ArrowUp,
  Heart
} from 'lucide-react';
import { gymConfig, getWhatsAppLink } from '../config/gymConfig';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const navOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-studio-black border-t border-studio-border/80 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
          
          {/* Brand & Manifesto (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-2.5 group focus:outline-none"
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

            <p className="text-sm text-studio-grey leading-relaxed max-w-sm pt-2">
              A premier athletic brand and bodybuilding arena crafted for those driven by strength, discipline, and uncompromising physical development.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={gymConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-sm bg-studio-charcoal border border-studio-border hover:border-studio-red hover:bg-studio-red/20 flex items-center justify-center text-studio-grey hover:text-white transition-all duration-200"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={gymConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-sm bg-studio-charcoal border border-studio-border hover:border-studio-red hover:bg-studio-red/20 flex items-center justify-center text-studio-grey hover:text-white transition-all duration-200"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                href={gymConfig.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-sm bg-studio-charcoal border border-studio-border hover:border-studio-red hover:bg-studio-red/20 flex items-center justify-center text-studio-grey hover:text-white transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={gymConfig.socials.phone}
                aria-label="Call"
                className="w-10 h-10 rounded-sm bg-studio-charcoal border border-studio-border hover:border-studio-red hover:bg-studio-red/20 flex items-center justify-center text-studio-grey hover:text-white transition-all duration-200"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-heading text-lg font-bold uppercase tracking-wider text-white border-l-2 border-studio-red pl-2.5">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-studio-grey">
              {gymConfig.navigation.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="hover:text-studio-red transition-colors duration-200 inline-block uppercase text-xs font-semibold tracking-wider"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={getWhatsAppLink("Hello! I want to schedule a visit to The Fitness Studio.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-studio-red transition-colors duration-200 inline-block uppercase text-xs font-semibold tracking-wider text-studio-red"
                >
                  Schedule A Visit →
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-heading text-lg font-bold uppercase tracking-wider text-white border-l-2 border-studio-red pl-2.5">
              Headquarters
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-studio-grey">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-studio-red flex-shrink-0 mt-0.5" />
                <span>
                  {gymConfig.contact.address.line1}, {gymConfig.contact.address.line2}, {gymConfig.contact.address.city}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-studio-red flex-shrink-0" />
                <a href={gymConfig.contact.phone} className="hover:text-white transition-colors">
                  {gymConfig.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-studio-red flex-shrink-0" />
                <a href={gymConfig.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  WhatsApp Support Available 24/7
                </a>
              </div>
            </div>

            {/* Back to Top Button */}
            <div className="pt-2">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 text-xs uppercase font-extrabold tracking-widest text-studio-grey hover:text-studio-red transition-colors duration-200"
              >
                <span>BACK TO TOP</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar / Copyright */}
        <div className="pt-8 border-t border-studio-border/60 flex flex-col sm:flex-row items-center justify-between text-xs text-studio-muted gap-4">
          <div>
            © {new Date().getFullYear()} {gymConfig.brand.name}. All Rights Reserved. Built for high performance.
          </div>
          <div className="flex items-center gap-6 text-[11px] uppercase tracking-wider font-semibold">
            <span>Discipline</span>
            <span className="w-1 h-1 rounded-full bg-studio-red" />
            <span>Strength</span>
            <span className="w-1 h-1 rounded-full bg-studio-red" />
            <span>Legacy</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

