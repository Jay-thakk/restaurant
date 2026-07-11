import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

/* ── Animated Counter ── */
function Counter({ end, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return (
    <span ref={ref} className="font-inter font-bold text-3xl sm:text-4xl md:text-5xl text-luxury-gold">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  { value: 10000, suffix: '+', label: 'Happy Guests' },
  { value: 50, suffix: '+', label: 'Signature Dishes' },
  { value: 5, suffix: '★', label: 'Customer Satisfaction' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function About() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="about" ref={sectionRef} className="section-padding bg-white relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-royal-blue/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[16/9] lg:aspect-[4/5] bg-marble">
              {/* Placeholder elegant image */}
              <div className="absolute inset-0 bg-gradient-to-br from-dark-navy via-royal-blue to-dark-navy flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto border-2 border-luxury-gold rounded-full flex items-center justify-center mb-3">
                    <span className="font-playfair text-luxury-gold text-2xl">A</span>
                  </div>
                  <p className="text-white/60 font-poppins text-xs tracking-widest uppercase">Interior</p>
                </div>
              </div>
            </div>
            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute bottom-4 right-4 lg:-bottom-6 lg:-right-6 glass-dark rounded-xl p-4 lg:p-5 shadow-2xl"
            >
              <p className="text-luxury-gold font-playfair text-sm lg:text-lg italic">"Where every meal becomes a memory"</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <div>
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="text-luxury-gold text-sm tracking-[0.25em] uppercase font-poppins mb-3"
            >
              Our Story
            </motion.p>
            <motion.h2
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="font-playfair text-charcoal text-3xl sm:text-4xl md:text-5xl font-bold mb-3"
            >
              A Legacy of <span className="text-royal-blue">Exquisite Dining</span>
            </motion.h2>
            <div className="marble-divider !mx-0 !ml-0 mb-6" />

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="text-charcoal/70 font-poppins leading-relaxed mb-5 text-base"
            >
              The Allen Restaurant was born from a vision to create more than just a dining destination — we crafted a sanctuary where exquisite cuisine meets breathtaking ambience. Our royal blue interiors, marble accents, and warm gold lighting set the stage for unforgettable moments.
            </motion.p>
            <motion.p
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="text-charcoal/70 font-poppins leading-relaxed mb-10 text-base"
            >
              Every dish is a masterpiece, prepared with the freshest ingredients by our award-winning chefs. From traditional Punjabi flavours to contemporary global cuisine, we deliver a culinary journey that delights every palate — while our modern QR-based ordering keeps the experience seamless.
            </motion.p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 border-t border-charcoal/10 pt-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  custom={i + 4}
                  variants={fadeUp}
                  initial="hidden"
                  animate={inView ? 'visible' : 'hidden'}
                  className="text-center"
                >
                  <Counter end={stat.value} suffix={stat.suffix} />
                  <p className="text-charcoal/50 font-poppins text-[11px] sm:text-xs tracking-wider uppercase mt-2">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
