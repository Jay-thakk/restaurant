import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Leaf, ChefHat, Sparkles, Zap, QrCode, Heart } from 'lucide-react';

const features = [
  { icon: Leaf, title: 'Fresh Ingredients', desc: 'Farm-to-table produce sourced daily from trusted local suppliers.' },
  { icon: ChefHat, title: 'Expert Chefs', desc: 'Award-winning culinary artists with decades of mastery.' },
  { icon: Sparkles, title: 'Elegant Ambience', desc: 'Royal interiors with marble, gold lighting & sophisticated arches.' },
  { icon: Zap, title: 'Quick Service', desc: 'Efficient kitchen workflows ensure your meal arrives promptly.' },
  { icon: QrCode, title: 'QR Ordering', desc: 'Scan, browse, order — a seamless digital dining experience.' },
  { icon: Heart, title: 'Family Friendly', desc: 'A warm space where families create beautiful memories together.' },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="section-padding bg-marble relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-royal-blue/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-0 w-60 h-60 bg-luxury-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-luxury-gold text-sm tracking-[0.25em] uppercase font-poppins mb-3"
          >
            Why Choose Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair text-charcoal text-4xl md:text-5xl font-bold"
          >
            The Allen <span className="text-royal-blue">Difference</span>
          </motion.h2>
          <div className="marble-divider mt-4" />
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative glass-light rounded-2xl p-8 hover:shadow-2xl hover:shadow-royal-blue/5 hover:border-luxury-gold/30 transition-all duration-500 overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-royal-blue/5 to-luxury-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-royal-blue/10 flex items-center justify-center mb-5 group-hover:bg-royal-blue/20 transition-colors duration-300">
                  <feature.icon size={26} className="text-royal-blue" />
                </div>
                <h3 className="font-playfair text-charcoal text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-charcoal/60 font-poppins text-sm leading-relaxed">{feature.desc}</p>
              </div>

              {/* Corner accent */}
              <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-luxury-gold/10 rounded-tl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
