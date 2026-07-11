import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { galleryImages } from '../data/restaurantData';

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [lightbox, setLightbox] = useState(null);

  return (
    <>
      <section id="gallery" ref={ref} className="section-padding bg-marble relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-luxury-gold text-sm tracking-[0.25em] uppercase font-poppins mb-3"
            >
              Visual Journey
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-playfair text-charcoal text-4xl md:text-5xl font-bold"
            >
              Our <span className="text-royal-blue">Gallery</span>
            </motion.h2>
            <div className="marble-divider mt-4" />
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5 space-y-4 sm:space-y-5">
            {galleryImages.map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="break-inside-avoid group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 cursor-pointer"
                onClick={() => setLightbox(img)}
                data-cursor="pointer"
              >
                {/* Placeholder image */}
                <div
                  className={`w-full bg-gradient-to-br from-dark-navy via-royal-blue to-dark-navy flex items-center justify-center ${
                    i % 3 === 0 ? 'aspect-[3/4]' : i % 3 === 1 ? 'aspect-square' : 'aspect-[4/3]'
                  }`}
                >
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto border border-luxury-gold/30 rounded-full flex items-center justify-center mb-2">
                      <span className="text-luxury-gold/60 font-playfair text-lg">{i + 1}</span>
                    </div>
                    <p className="text-white/30 font-poppins text-xs capitalize">{img.category}</p>
                  </div>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-dark-navy/0 group-hover:bg-dark-navy/40 transition-colors duration-500 flex items-end p-4">
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="text-white font-poppins text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    {img.alt}
                  </motion.p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="lightbox-overlay"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10"
            aria-label="Close lightbox"
          >
            <X size={28} />
          </button>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-4xl max-h-[80vh] rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-[90vw] max-w-[700px] aspect-[4/3] bg-gradient-to-br from-dark-navy via-royal-blue to-dark-navy flex items-center justify-center p-6">
              <div className="text-center px-4">
                <div className="w-16 h-16 md:w-20 md:h-20 mx-auto border-2 border-luxury-gold/40 rounded-full flex items-center justify-center mb-4">
                  <span className="text-luxury-gold font-playfair text-xl md:text-2xl">{lightbox.id}</span>
                </div>
                <p className="text-white/60 font-poppins text-xs md:text-sm max-w-xs md:max-w-md mx-auto">{lightbox.alt}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
