import { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { QrCode, Smartphone, ShoppingCart, ChefHat, UtensilsCrossed, ArrowRight, CheckCircle2, Scan } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const steps = [
  { icon: QrCode, label: 'Scan QR Code', desc: 'Each table has a unique QR code' },
  { icon: Smartphone, label: 'Digital Menu Opens', desc: 'Browse the full menu instantly' },
  { icon: ShoppingCart, label: 'Add Food', desc: 'Select dishes and customise' },
  { icon: CheckCircle2, label: 'Place Order', desc: 'Confirm with a single tap' },
  { icon: ChefHat, label: 'Kitchen Receives', desc: 'Instant digital relay to the kitchen' },
  { icon: UtensilsCrossed, label: 'Food Served', desc: 'Fresh to your table, fast' },
];

const tables = [
  { id: 'table-01', label: 'Table 01' },
  { id: 'table-02', label: 'Table 02' },
  { id: 'table-03', label: 'Table 03' },
  { id: 'table-04', label: 'Table 04' },
  { id: 'table-05', label: 'Table 05' },
  { id: 'table-06', label: 'Table 06' },
  { id: 'table-07', label: 'Table 07' },
  { id: 'table-08', label: 'Table 08' },
];

export default function QROrdering() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [selectedTable, setSelectedTable] = useState('table-08');
  const [origin, setOrigin] = useState('');

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const qrUrl = `${origin}/menu/${selectedTable}`;

  return (
    <section id="qr-ordering" ref={ref} className="section-padding bg-dark-navy relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-royal-blue/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-luxury-gold/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-luxury-gold text-sm tracking-[0.25em] uppercase font-poppins mb-3"
          >
            Smart Ordering
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair text-white text-4xl md:text-5xl font-bold mb-4"
          >
            Scan. Order.{' '}
            <span className="gold-text">Enjoy.</span>
          </motion.h2>
          <div className="marble-divider" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 font-poppins text-base max-w-2xl mx-auto mt-4 leading-relaxed"
          >
            No waiting for menus. Simply scan the QR code on your table and your entire dining experience goes digital.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          {/* Left — How It Works + Steps */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="font-playfair text-white text-2xl font-semibold mb-8"
            >
              How It Works
            </motion.h3>

            {/* Steps */}
            <div className="space-y-5 mb-10">
              {steps.map((step, i) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-royal-blue/20 flex items-center justify-center group-hover:bg-luxury-gold/20 transition-colors duration-300 shrink-0">
                    <step.icon size={22} className="text-luxury-gold" />
                  </div>
                  <div className="pt-1">
                    <span className="text-white font-poppins font-medium text-sm block">{step.label}</span>
                    <span className="text-white/40 font-poppins text-xs block mt-0.5">{step.desc}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="hidden sm:flex items-center ml-auto pt-2">
                      <ArrowRight size={14} className="text-luxury-gold/30" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Link to="/menu/table-08" className="btn-luxury btn-luxury-primary">
                Try Demo <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>

          {/* Right — QR Codes Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Table Selector */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-playfair text-white text-2xl font-semibold">Scan to Order</h3>
              <div className="flex items-center gap-2 text-white/40">
                <Scan size={16} className="text-luxury-gold" />
                <span className="font-poppins text-xs">Use your phone camera</span>
              </div>
            </div>

            {/* Active QR Code Display */}
            <div className="glass-dark rounded-2xl p-4 sm:p-8 mb-6">
              <div className="flex flex-col items-center">
                {/* QR Code */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 mb-5 shadow-lg shadow-black/20">
                  {origin && (
                    <QRCodeSVG
                      value={qrUrl}
                      size={180}
                      level="H"
                      bgColor="#FFFFFF"
                      fgColor="#12284C"
                      imageSettings={{
                        src: '',
                        height: 0,
                        width: 0,
                        excavate: false,
                      }}
                    />
                  )}
                </div>

                {/* Table Info */}
                <div className="text-center">
                  <p className="text-luxury-gold font-playfair text-xl font-semibold mb-1">
                    {tables.find(t => t.id === selectedTable)?.label}
                  </p>
                  <p className="text-white/40 font-poppins text-xs mb-1">The Allen Restaurant</p>
                  <p className="text-white/25 font-poppins text-[11px] break-all max-w-[260px]">{qrUrl}</p>
                </div>
              </div>
            </div>

            {/* Table Grid Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {tables.map((table, i) => (
                <motion.button
                  key={table.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.04 }}
                  onClick={() => setSelectedTable(table.id)}
                  className={`py-3 rounded-xl text-xs font-poppins font-medium transition-all duration-300 ${
                    selectedTable === table.id
                      ? 'bg-luxury-gold text-dark-navy shadow-lg shadow-luxury-gold/20'
                      : 'bg-white/5 text-white/50 border border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                  data-cursor="pointer"
                >
                  {table.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
