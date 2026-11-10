import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, ZoomIn, X, Dumbbell, Sparkles } from 'lucide-react';
import { gymConfig } from '../config/gymConfig';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('ALL');

  const categories = ['ALL', 'Strength Training', 'Weightlifting', 'Dumbbells & Equipment', 'Gym Interior', 'Workout Environment'];

  const filteredImages = filter === 'ALL'
    ? gymConfig.galleryImages
    : gymConfig.galleryImages.filter(img => img.category.toLowerCase().includes(filter.toLowerCase()));

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-studio-black relative overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-studio-red/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-studio-charcoal border border-studio-border text-xs uppercase tracking-[0.25em] font-extrabold text-studio-red mb-3">
              <Camera className="w-3.5 h-3.5" />
              <span>THE IRON SANCTUARY</span>
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              GYM <span className="text-studio-red drop-shadow-[0_0_20px_rgba(229,9,20,0.5)]">GALLERY</span>
            </h2>
            <p className="mt-2 text-studio-grey max-w-xl text-sm sm:text-base font-normal">
              Take an inside look at our championship training grounds. Heavy steel, industrial architecture, and an atmosphere forged for glory.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {['ALL', 'Strength Training', 'Weightlifting', 'Gym Interior'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-sm text-xs uppercase tracking-wider font-bold whitespace-nowrap transition-all duration-200 border ${
                  filter === cat
                    ? 'bg-studio-red text-white border-studio-red shadow-red-sm'
                    : 'bg-studio-charcoal text-studio-grey border-studio-border hover:border-studio-red/60 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-12 gap-4 sm:gap-6">
          {filteredImages.map((image, idx) => (
            <motion.div
              key={image.title + idx}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              onClick={() => setSelectedImage(image)}
              className={`${image.span} group relative overflow-hidden rounded-sm cursor-pointer border border-studio-border/70 bg-studio-charcoal hover:border-studio-red transition-all duration-300 shadow-lg`}
            >
              {/* Image Container with Zoom */}
              <div className={`w-full ${image.height} overflow-hidden relative`}>
                <img
                  src={image.src}
                  alt={image.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transform group-hover:scale-110 transition-transform duration-700 ease-out filter brightness-90 group-hover:brightness-100"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-studio-black via-studio-black/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                <div className="absolute inset-0 bg-studio-red/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Corner Red Accent Bracket */}
                <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-transparent group-hover:border-studio-red transition-all duration-300 pointer-events-none" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-transparent group-hover:border-studio-red transition-all duration-300 pointer-events-none" />

                {/* Hover Quick Zoom Icon */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-sm bg-studio-black/80 border border-studio-border/80 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <ZoomIn className="w-4 h-4 text-studio-red" />
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block px-2.5 py-0.5 rounded-sm bg-studio-red text-white text-[10px] uppercase font-black tracking-widest mb-2 shadow-red-sm">
                    {image.category}
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl text-white font-bold uppercase tracking-wide drop-shadow-md">
                    {image.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Motivational Banner under gallery */}
        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-studio-muted font-bold">
            NO FILTERS. NO SHORTCUTS. ONLY RELENTLESS REPETITIONS.
          </p>
        </div>

      </div>

      {/* Lightbox Modal for Full View */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-studio-charcoal border border-studio-red rounded-sm overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/80 border border-studio-border text-white hover:text-studio-red flex items-center justify-center transition-colors"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="max-h-[75vh] overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full h-auto max-h-[75vh] object-contain"
                />
              </div>

              <div className="p-6 bg-studio-charcoal border-t border-studio-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase font-extrabold text-studio-red tracking-widest">
                    {selectedImage.category}
                  </span>
                  <h4 className="font-heading text-2xl text-white uppercase tracking-wider mt-0.5">
                    {selectedImage.title}
                  </h4>
                </div>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="px-5 py-2 bg-studio-black hover:bg-studio-red text-white text-xs uppercase font-extrabold tracking-wider rounded-sm border border-studio-border transition-colors"
                >
                  Close Viewer
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

