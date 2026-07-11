import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../data/restaurantData';

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const testimonial = testimonials[current];

  return (
    <section ref={ref} className="section-padding bg-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-luxury-gold/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-luxury-gold text-sm tracking-[0.25em] uppercase font-poppins mb-3"
          >
            Testimonials
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair text-charcoal text-4xl md:text-5xl font-bold"
          >
            What Our <span className="text-royal-blue">Guests</span> Say
          </motion.h2>
          <div className="marble-divider mt-4" />
        </div>

        {/* Testimonial Card */}
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-light rounded-3xl p-8 md:p-12 hover:shadow-2xl hover:shadow-royal-blue/5 hover:border-luxury-gold/30 transition-all duration-500 relative"
        >
          <Quote size={48} className="text-luxury-gold/15 absolute top-6 left-8" />

          <div className="text-center relative z-10">
            {/* Avatar */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-royal-blue to-dark-navy flex items-center justify-center mx-auto mb-6">
              <span className="text-luxury-gold font-playfair font-bold text-lg">{testimonial.avatar}</span>
            </div>

            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} size={18} className="text-luxury-gold fill-luxury-gold" />
              ))}
            </div>

            {/* Quote */}
            <p className="text-charcoal/70 font-poppins text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8 italic">
              "{testimonial.text}"
            </p>

            {/* Name */}
            <h4 className="font-playfair text-charcoal text-lg font-semibold">{testimonial.name}</h4>
            <p className="text-luxury-gold font-poppins text-sm">{testimonial.role}</p>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={prev}
            className="w-12 h-12 rounded-full border border-charcoal/10 flex items-center justify-center hover:border-luxury-gold hover:bg-luxury-gold/5 transition-all duration-300"
            aria-label="Previous testimonial"
            data-cursor="pointer"
          >
            <ChevronLeft size={20} className="text-charcoal" />
          </motion.button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? 'bg-luxury-gold w-6' : 'bg-charcoal/20'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={next}
            className="w-12 h-12 rounded-full border border-charcoal/10 flex items-center justify-center hover:border-luxury-gold hover:bg-luxury-gold/5 transition-all duration-300"
            aria-label="Next testimonial"
            data-cursor="pointer"
          >
            <ChevronRight size={20} className="text-charcoal" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
