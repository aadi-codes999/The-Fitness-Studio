import React from 'react';
import { motion } from 'framer-motion';
import { Check, Flame, Zap, Shield, ArrowRight, MessageCircle } from 'lucide-react';
import { gymConfig, getMembershipWhatsAppLink } from '../config/gymConfig';

export default function Pricing() {
  return (
    <section id="membership" className="py-24 sm:py-32 bg-studio-charcoal relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-studio-red/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-studio-black border border-studio-border text-xs uppercase tracking-[0.25em] font-extrabold text-studio-red mb-4"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>TRANSPARENT PLANS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white"
          >
            INVEST IN <span className="text-studio-red drop-shadow-[0_0_25px_rgba(229,9,20,0.45)]">YOUR STRENGTH.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-studio-grey leading-relaxed"
          >
            No hidden fees. No binding multi-year contracts. Just honest pricing for an elite gym facility built to build champions.
          </motion.p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 items-stretch">
          {gymConfig.pricingPlans.map((plan, idx) => {
            const isQuarterly = plan.isPopular;
            const waUrl = getMembershipWhatsAppLink(
              plan.name.charAt(0).toUpperCase() + plan.name.slice(1).toLowerCase()
            );

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className={`relative rounded-sm flex flex-col justify-between transition-all duration-300 ${
                  isQuarterly
                    ? 'bg-studio-black border-2 border-studio-red shadow-red-md lg:-translate-y-4 z-20 hover:shadow-red-lg'
                    : 'bg-studio-black/85 border border-studio-border/90 hover:border-studio-red/70 hover:shadow-lg hover:-translate-y-1'
                }`}
              >
                {/* Popular Badge */}
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-30">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-studio-red text-white text-xs uppercase font-extrabold tracking-widest shadow-red-sm border border-red-400/30">
                      <Zap className="w-3.5 h-3.5 fill-white" />
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Card Top / Header */}
                <div className="p-8 sm:p-10">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase font-extrabold tracking-[0.2em] text-studio-red">
                      {plan.duration}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-studio-muted font-bold">
                      TFS PASS
                    </span>
                  </div>

                  <h3 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase text-white mt-2 tracking-wide">
                    {plan.name}
                  </h3>

                  <p className="text-xs text-studio-grey mt-2 min-h-[36px] leading-relaxed">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mt-6 pt-6 border-t border-studio-border/70 flex items-baseline">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white mr-1 font-heading">
                      ₹
                    </span>
                    <span className="font-heading text-5xl sm:text-6xl font-black text-white tracking-tight">
                      {plan.price}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-studio-grey font-bold ml-2">
                      {plan.billingPeriod}
                    </span>
                  </div>

                  {/* Features List */}
                  <div className="mt-8 space-y-3.5">
                    <p className="text-xs uppercase tracking-wider text-white font-extrabold mb-3">
                      Plan Inclusions:
                    </p>
                    {plan.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-studio-red/15 flex items-center justify-center flex-shrink-0 mt-0.5 border border-studio-red/40">
                          <Check className="w-3 h-3 text-studio-red stroke-[3]" />
                        </div>
                        <span className="text-xs sm:text-sm text-studio-grey leading-tight">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action Button */}
                <div className="p-8 sm:p-10 pt-0">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-4 px-6 rounded-sm font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all duration-300 ${
                      isQuarterly
                        ? 'bg-studio-red hover:bg-studio-red-dark text-white shadow-red-sm hover:shadow-red-md'
                        : 'bg-studio-charcoal hover:bg-studio-red text-white border border-studio-border hover:border-studio-red'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>JOIN NOW</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <p className="text-[10px] text-center text-studio-muted uppercase tracking-wider font-semibold mt-3">
                    Instant WhatsApp Activation
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-16 text-center bg-studio-black/60 border border-studio-border p-6 rounded-sm max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <Shield className="w-8 h-8 text-studio-red flex-shrink-0" />
          <div className="text-left text-xs sm:text-sm text-studio-grey">
            <span className="text-white font-bold uppercase">No Initiation or Hidden Facility Fees.</span> Every pass grants unrestricted access to all strength zones, locker facilities, and expert floor assistance.
          </div>
        </div>

      </div>
    </section>
  );
}

