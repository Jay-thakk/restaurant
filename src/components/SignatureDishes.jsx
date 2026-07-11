import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Clock, Plus } from 'lucide-react';
import { signatureDishes } from '../data/restaurantData';
import { useCart } from '../context/CartContext';

export default function SignatureDishes() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { addItem } = useCart();

  return (
    <section ref={ref} className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-luxury-gold text-sm tracking-[0.25em] uppercase font-poppins mb-3"
          >
            Chef's Selection
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair text-charcoal text-4xl md:text-5xl font-bold"
          >
            Signature <span className="text-royal-blue">Dishes</span>
          </motion.h2>
          <div className="marble-divider mt-4" />
        </div>

        {/* Dishes Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {signatureDishes.map((dish, i) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className="group glass-light rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-royal-blue/5 hover:border-luxury-gold/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden bg-marble">
                <div className="absolute inset-0 bg-gradient-to-br from-dark-navy via-royal-blue/80 to-dark-navy flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
                  <span className="font-playfair text-white/20 text-6xl">{dish.name.charAt(0)}</span>
                </div>
                {/* Veg / Non-Veg Badge */}
                <div className={`absolute top-4 left-4 w-5 h-5 rounded-sm border-2 flex items-center justify-center ${dish.isVeg ? 'border-success' : 'border-red-500'}`}>
                  <div className={`w-2.5 h-2.5 rounded-full ${dish.isVeg ? 'bg-success' : 'bg-red-500'}`} />
                </div>
                {/* Prep Time */}
                <div className="absolute top-4 right-4 bg-dark-navy/70 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                  <Clock size={12} className="text-luxury-gold" />
                  <span className="text-white text-xs font-poppins">{dish.prepTime}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-playfair text-charcoal text-lg font-semibold mb-1">{dish.name}</h3>
                <p className="text-charcoal/50 font-poppins text-sm leading-relaxed mb-4 line-clamp-2">{dish.description}</p>

                <div className="flex items-center justify-between">
                  <span className="font-inter text-royal-blue text-xl font-bold">₹{dish.price}</span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => addItem(dish)}
                    className="w-10 h-10 rounded-full bg-luxury-gold flex items-center justify-center text-dark-navy hover:shadow-lg hover:shadow-luxury-gold/30 transition-shadow duration-300"
                    aria-label={`Add ${dish.name} to cart`}
                    data-cursor="pointer"
                  >
                    <Plus size={18} strokeWidth={2.5} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
