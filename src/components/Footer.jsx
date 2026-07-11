import { Link } from 'react-router-dom';
import { Globe, MessageCircle, Send, Share2, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';

const socialLinks = [
  { icon: Globe, href: '#', label: 'Website' },
  { icon: MessageCircle, href: '#', label: 'Messages' },
  { icon: Send, href: '#', label: 'Contact' },
  { icon: Share2, href: '#', label: 'Share' },
];

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Order Dashboard', href: '/order' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-dark-navy border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-3 gap-12 items-start">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full border-2 border-luxury-gold flex items-center justify-center">
                <span className="font-playfair text-luxury-gold font-bold text-lg">A</span>
              </div>
              <div>
                <span className="font-playfair text-white text-lg">The Allen</span>
                <span className="block text-luxury-gold text-[10px] tracking-[0.25em] uppercase font-poppins">Restaurant</span>
              </div>
            </div>
            <p className="text-white/40 font-poppins text-sm leading-relaxed max-w-xs">
              Experience exceptional dining in a space designed for memories. Luxury, warmth, and culinary artistry.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-white text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-white/40 hover:text-luxury-gold font-poppins text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-playfair text-white text-lg font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-luxury-gold hover:border-luxury-gold/30 transition-all duration-300"
                  aria-label={social.label}
                  data-cursor="pointer"
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
            <p className="text-white/30 font-poppins text-xs mt-6">
              Open Daily: 11AM – 11PM
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/25 font-poppins text-xs">
            © {new Date().getFullYear()} The Allen Restaurant. All rights reserved.
          </p>
          <motion.button
            whileHover={{ y: -3 }}
            onClick={scrollTop}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-luxury-gold hover:border-luxury-gold/30 transition-all duration-300"
            aria-label="Scroll to top"
            data-cursor="pointer"
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
