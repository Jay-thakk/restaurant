import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Menu', href: '/menu' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileOpen]);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (href.startsWith('/#')) {
      const id = href.slice(2);
      if (location.pathname !== '/') {
        // Navigate to home, then scroll
        window.location.href = href;
        return;
      }
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
          scrolled
            ? 'bg-dark-navy/80 backdrop-blur-xl border-b border-luxury-gold/10 shadow-lg shadow-dark-navy/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" aria-label="Home">
            <div className="w-10 h-10 rounded-full border-2 border-luxury-gold flex items-center justify-center group-hover:bg-luxury-gold/10 transition-colors duration-300">
              <span className="font-playfair text-luxury-gold font-bold text-lg">A</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-playfair text-white text-lg tracking-wide">The Allen</span>
              <span className="block text-luxury-gold text-[10px] tracking-[0.25em] uppercase font-poppins">Restaurant</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                {link.href.startsWith('/') && !link.href.startsWith('/#') ? (
                  <Link
                    to={link.href}
                    className="text-white/80 hover:text-luxury-gold text-sm tracking-[0.08em] uppercase font-poppins font-medium transition-colors duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 hover:after:w-full after:h-[1.5px] after:bg-luxury-gold after:transition-all after:duration-300"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-white/80 hover:text-luxury-gold text-sm tracking-[0.08em] uppercase font-poppins font-medium transition-colors duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 hover:after:w-full after:h-[1.5px] after:bg-luxury-gold after:transition-all after:duration-300 bg-transparent border-none"
                  >
                    {link.label}
                  </button>
                )}
              </li>
            ))}
          </ul>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              to="/menu"
              className="hidden md:inline-flex btn-luxury btn-luxury-primary text-xs py-2.5 px-5"
            >
              View Menu
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white p-2"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[999] bg-dark-navy/95 backdrop-blur-2xl pt-24 px-8 lg:hidden"
          >
            <ul className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  {link.href.startsWith('/') && !link.href.startsWith('/#') ? (
                    <Link
                      to={link.href}
                      className="text-white text-2xl font-playfair tracking-wide hover:text-luxury-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className="text-white text-2xl font-playfair tracking-wide hover:text-luxury-gold transition-colors bg-transparent border-none"
                    >
                      {link.label}
                    </button>
                  )}
                </motion.li>
              ))}
            </ul>
            <div className="mt-10">
              <Link
                to="/menu"
                className="btn-luxury btn-luxury-primary"
              >
                View Menu
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
