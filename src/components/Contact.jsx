import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  Phone, 
  MapPin, 
  Clock, 
  Mail, 
  Instagram, 
  Facebook, 
  Send, 
  ArrowUpRight,
  Dumbbell
} from 'lucide-react';
import { gymConfig, getWhatsAppLink } from '../config/gymConfig';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: 'Muscle Building & Hypertrophy',
    preferredTime: 'Morning (6 AM - 10 AM)',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Hello The Fitness Studio! My name is ${formData.name || 'Athlete'}. I want to join for ${formData.goal}. My preferred training time is ${formData.preferredTime}. Contact: ${formData.phone || 'WhatsApp'}.`;
    window.open(getWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-studio-black relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-studio-red/10 rounded-full blur-[180px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-studio-charcoal border border-studio-border text-xs uppercase tracking-[0.25em] font-extrabold text-studio-red mb-4"
          >
            <Dumbbell className="w-3.5 h-3.5" />
            <span>JOIN THE BROTHERHOOD OF IRON</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight"
          >
            READY TO BUILD A <br />
            <span className="text-studio-red drop-shadow-[0_0_25px_rgba(229,9,20,0.45)]">
              STRONGER YOU?
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-studio-grey max-w-2xl leading-relaxed"
          >
            Drop by our facility, call our front desk, or send us a WhatsApp message.
            Your transformation begins the moment you step through our doors.
          </motion.p>
        </div>

        {/* Content Layout: Contact Info & Interactive Quick Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* LEFT 6 COLS: CONTACT INFORMATION & CHANNELS */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Quick Primary Actions: Call & WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* WhatsApp CTA Card */}
              <a
                href={gymConfig.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-sm bg-studio-charcoal border border-studio-border hover:border-studio-red transition-all duration-300 flex flex-col justify-between hover:shadow-red-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-sm bg-studio-black border border-studio-border flex items-center justify-center text-studio-red group-hover:bg-studio-red group-hover:text-white transition-colors duration-200">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-studio-grey group-hover:text-studio-red transition-colors" />
                </div>
                <div className="mt-6">
                  <div className="text-xs uppercase font-extrabold tracking-wider text-studio-red">
                    Instant Messaging
                  </div>
                  <div className="font-heading text-2xl uppercase font-bold text-white mt-1">
                    WhatsApp Chat
                  </div>
                  <div className="text-xs text-studio-grey mt-1">
                    Connect directly with gym managers
                  </div>
                </div>
              </a>

              {/* Call CTA Card */}
              <a
                href={gymConfig.socials.phone}
                className="group p-6 rounded-sm bg-studio-charcoal border border-studio-border hover:border-studio-red transition-all duration-300 flex flex-col justify-between hover:shadow-red-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-sm bg-studio-black border border-studio-border flex items-center justify-center text-studio-red group-hover:bg-studio-red group-hover:text-white transition-colors duration-200">
                    <Phone className="w-6 h-6" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-studio-grey group-hover:text-studio-red transition-colors" />
                </div>
                <div className="mt-6">
                  <div className="text-xs uppercase font-extrabold tracking-wider text-studio-red">
                    Direct Line
                  </div>
                  <div className="font-heading text-2xl uppercase font-bold text-white mt-1">
                    Call Reception
                  </div>
                  <div className="text-xs text-studio-grey mt-1">
                    {gymConfig.contact.phoneDisplay}
                  </div>
                </div>
              </a>
            </div>

            {/* Address & Hours Information */}
            <div className="p-6 sm:p-8 rounded-sm bg-studio-charcoal/80 border border-studio-border space-y-6">
              {/* Gym Location */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-studio-black border border-studio-border flex items-center justify-center text-studio-red flex-shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading text-xl font-bold uppercase tracking-wide text-white">
                    Gym Location
                  </h4>
                  <p className="text-sm text-studio-grey mt-1 leading-relaxed">
                    {gymConfig.contact.address.line1}, {gymConfig.contact.address.line2}
                    <br />
                    {gymConfig.contact.address.city}
                  </p>
                  <a
                    href={gymConfig.contact.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-studio-red font-bold uppercase tracking-wider mt-2 hover:underline"
                  >
                    <span>View on Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Training Hours */}
              <div className="flex items-start gap-4 pt-6 border-t border-studio-border/70">
                <div className="w-10 h-10 rounded-sm bg-studio-black border border-studio-border flex items-center justify-center text-studio-red flex-shrink-0 mt-1">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="w-full">
                  <h4 className="font-heading text-xl font-bold uppercase tracking-wide text-white">
                    Operating Hours
                  </h4>
                  <div className="mt-2 space-y-1.5 text-sm text-studio-grey">
                    {gymConfig.contact.hours.map((h, i) => (
                      <div key={i} className="flex justify-between items-center text-xs sm:text-sm">
                        <span className="font-semibold text-white">{h.days}:</span>
                        <span className="text-studio-grey">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-6 border-t border-studio-border/70 flex items-center justify-between flex-wrap gap-4">
                <div className="text-xs uppercase font-extrabold tracking-wider text-white">
                  Follow Our Athletes:
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={gymConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-studio-black border border-studio-border hover:border-studio-red text-studio-grey hover:text-white text-xs font-bold transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-studio-red" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={gymConfig.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-studio-black border border-studio-border hover:border-studio-red text-studio-grey hover:text-white text-xs font-bold transition-colors"
                  >
                    <Facebook className="w-4 h-4 text-studio-red" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT 6 COLS: QUICK JOIN INQUIRY FORM (DIRECT WHATSAPP TRIGGER) */}
          <div className="lg:col-span-6 bg-studio-charcoal border border-studio-border p-8 sm:p-10 rounded-sm relative">
            <div className="border-l-4 border-studio-red pl-4 mb-6">
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase text-white tracking-wide">
                CLAIM YOUR FREE TRIAL PASS
              </h3>
              <p className="text-xs text-studio-grey mt-1">
                Fill this quick dispatch to connect with a head trainer right now on WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase font-bold tracking-wider text-studio-grey mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-studio-black border border-studio-border focus:border-studio-red rounded-sm text-sm text-white placeholder-studio-muted focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-bold tracking-wider text-studio-grey mb-1.5">
                  Contact Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-studio-black border border-studio-border focus:border-studio-red rounded-sm text-sm text-white placeholder-studio-muted focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-bold tracking-wider text-studio-grey mb-1.5">
                  Primary Fitness Objective
                </label>
                <select
                  value={formData.goal}
                  onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                  className="w-full px-4 py-3 bg-studio-black border border-studio-border focus:border-studio-red rounded-sm text-sm text-white focus:outline-none transition-colors"
                >
                  <option value="Muscle Building & Hypertrophy">Muscle Building & Hypertrophy</option>
                  <option value="Powerlifting & Raw Strength">Powerlifting & Raw Strength</option>
                  <option value="Fat Loss & Body Recomposition">Fat Loss & Body Recomposition</option>
                  <option value="Athletic Conditioning">Athletic Conditioning</option>
                  <option value="1-on-1 Personal Training">1-on-1 Personal Training</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase font-bold tracking-wider text-studio-grey mb-1.5">
                  Preferred Training Slot
                </label>
                <select
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  className="w-full px-4 py-3 bg-studio-black border border-studio-border focus:border-studio-red rounded-sm text-sm text-white focus:outline-none transition-colors"
                >
                  <option value="Morning (6 AM - 10 AM)">Morning (6 AM - 10 AM)</option>
                  <option value="Afternoon (11 AM - 4 PM)">Afternoon (11 AM - 4 PM)</option>
                  <option value="Evening Prime (5 PM - 9 PM)">Evening Prime (5 PM - 9 PM)</option>
                  <option value="Night Lift (9 PM - 11 PM)">Night Lift (9 PM - 11 PM)</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 px-6 bg-studio-red hover:bg-studio-red-dark text-white font-extrabold text-sm uppercase tracking-wider rounded-sm flex items-center justify-center gap-2.5 transition-all duration-300 shadow-red-sm hover:shadow-red-md"
                >
                  <Send className="w-4 h-4" />
                  <span>CLAIM TRIAL VIA WHATSAPP</span>
                </button>
              </div>

              <p className="text-[11px] text-center text-studio-muted">
                100% Free Consultation. No payment required.
              </p>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}

