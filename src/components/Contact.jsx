import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Location',
    lines: ['123 Luxury Lane, Premium Plaza', 'City Center, India 400001'],
  },
  {
    icon: Phone,
    title: 'Reservations',
    lines: ['+91 98765 43210', '+91 12345 67890'],
  },
  {
    icon: Clock,
    title: 'Opening Hours',
    lines: ['Mon – Fri: 11:00 AM – 11:00 PM', 'Sat – Sun: 10:00 AM – 11:30 PM'],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['reservations@theallen.com', 'info@theallen.com'],
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" ref={ref} className="section-padding bg-dark-navy relative overflow-hidden">
      {/* Glows */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-royal-blue/10 rounded-full blur-[100px]" />
      <div className="absolute top-0 right-0 w-60 h-60 bg-luxury-gold/5 rounded-full blur-[80px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-luxury-gold text-sm tracking-[0.25em] uppercase font-poppins mb-3"
          >
            Get In Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair text-white text-4xl md:text-5xl font-bold"
          >
            Contact <span className="gold-text">Us</span>
          </motion.h2>
          <div className="marble-divider mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-2xl overflow-hidden border border-white/10 h-80 lg:h-full min-h-[320px]"
          >
            <div className="w-full h-full bg-gradient-to-br from-royal-blue/20 to-dark-navy flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="text-luxury-gold/40 mx-auto mb-4" />
                <p className="text-white/40 font-poppins text-sm">Google Maps Integration</p>
                <p className="text-white/25 font-poppins text-xs mt-1">Will be connected in production</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-dark rounded-2xl p-6 hover:border-luxury-gold/25 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-royal-blue/20 flex items-center justify-center mb-4">
                  <item.icon size={20} className="text-luxury-gold" />
                </div>
                <h4 className="font-playfair text-white text-lg font-semibold mb-2">{item.title}</h4>
                {item.lines.map((line, j) => (
                  <p key={j} className="text-white/50 font-poppins text-sm leading-relaxed">{line}</p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
