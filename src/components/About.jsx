import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Shield, TrendingUp, CheckCircle2, Award, Users } from 'lucide-react';
import { gymConfig } from '../config/gymConfig';

export default function About() {
  const featureIcons = [
    <Dumbbell className="w-7 h-7 text-studio-red" />,
    <Shield className="w-7 h-7 text-studio-red" />,
    <TrendingUp className="w-7 h-7 text-studio-red" />
  ];

  return (
    <section id="about" className="py-24 sm:py-32 bg-studio-charcoal relative overflow-hidden">
      {/* Decorative architectural background lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(90deg, #FFFFFF 1px, transparent 1px), linear-gradient(180deg, #FFFFFF 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-studio-black border border-studio-border text-xs uppercase tracking-[0.25em] font-extrabold text-studio-red mb-4"
          >
            <span>THE PHILOSOPHY</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight"
          >
            MORE THAN A GYM. <br />
            <span className="text-studio-red drop-shadow-[0_0_25px_rgba(229,9,20,0.4)]">
              IT'S A MINDSET.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-studio-grey leading-relaxed font-normal"
          >
            At The Fitness Studio, we eliminate the noise and focus on what truly builds elite humans:
            brutal consistency, progressive overload, and an indomitable mental drive. We are not a spa;
            we are an athletic sanctuary forged for those who refuse mediocrity.
          </motion.p>
        </div>

        {/* 3 Core Pillars / Features */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {gymConfig.aboutFeatures.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="group relative bg-studio-black/90 p-8 rounded-sm border border-studio-border hover:border-studio-red/70 transition-all duration-300 flex flex-col justify-between hover:shadow-red-sm transform hover:-translate-y-1.5"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-0 h-1 bg-studio-red group-hover:w-full transition-all duration-500" />

              <div>
                {/* Icon & Counter */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-sm bg-studio-charcoal border border-studio-border/80 flex items-center justify-center group-hover:bg-studio-red/10 group-hover:border-studio-red transition-colors duration-300">
                    {featureIcons[idx]}
                  </div>
                  <span className="font-heading text-4xl text-studio-border/50 group-hover:text-studio-red/30 transition-colors duration-300 font-bold">
                    0{idx + 1}
                  </span>
                </div>

                <div className="text-xs uppercase tracking-widest text-studio-red font-bold mb-1">
                  {feature.tagline}
                </div>

                <h3 className="font-heading text-3xl font-extrabold text-white tracking-wide uppercase mb-3">
                  {feature.title}
                </h3>

                <p className="text-sm text-studio-grey leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Bottom Metric Badge */}
              <div className="mt-8 pt-6 border-t border-studio-border/50 flex items-baseline gap-2">
                <span className="font-heading text-2xl font-black text-white group-hover:text-studio-red transition-colors">
                  {feature.metric}
                </span>
                <span className="text-xs text-studio-muted uppercase tracking-wider font-semibold">
                  {feature.metricLabel}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Supporting Credibility Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 bg-studio-black/80 border border-studio-border/80 rounded-sm p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-studio-border/60"
        >
          <div className="pt-4 md:pt-0 flex items-center justify-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-studio-red flex-shrink-0" />
            <div className="text-left">
              <div className="text-sm font-extrabold uppercase text-white tracking-wide">
                Calibrated Competition Plates
              </div>
              <div className="text-xs text-studio-grey">Accuracy down to grams</div>
            </div>
          </div>

          <div className="pt-4 md:pt-0 md:px-4 flex items-center justify-center gap-3">
            <Award className="w-6 h-6 text-studio-red flex-shrink-0" />
            <div className="text-left">
              <div className="text-sm font-extrabold uppercase text-white tracking-wide">
                Certified Strength Coaches
              </div>
              <div className="text-xs text-studio-grey">National bodybuilding champions</div>
            </div>
          </div>

          <div className="pt-4 md:pt-0 md:px-4 flex items-center justify-center gap-3">
            <Users className="w-6 h-6 text-studio-red flex-shrink-0" />
            <div className="text-left">
              <div className="text-sm font-extrabold uppercase text-white tracking-wide">
                Zero Distraction Zone
              </div>
              <div className="text-xs text-studio-grey">Pure work ethic & respect</div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

