import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Clock, Plus, Minus, Search, Flame, ChefHat, Soup, Leaf, Pizza, IceCream, Coffee } from 'lucide-react';
import { menuItems, menuCategories } from '../data/restaurantData';
import { useCart } from '../context/CartContext';

const iconMap = {
  Flame: Flame,
  ChefHat: ChefHat,
  Soup: Soup,
  Leaf: Leaf,
  Pizza: Pizza,
  IceCreamCone: IceCream,
  Coffee: Coffee,
};

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('starters');
  const [searchQuery, setSearchQuery] = useState('');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const { items: cartItems, addItem, updateQty } = useCart();

  const filteredItems = menuItems.filter(item => {
    const matchCategory = item.category === activeCategory;
    const matchSearch = searchQuery === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <main className="min-h-screen bg-marble pt-24">
      {/* Hero Banner */}
      <section className="bg-dark-navy py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-navy via-royal-blue/20 to-dark-navy" />
        <div className="absolute inset-0 opacity-10"
          style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.2) 0%, transparent 60%)' }}
        />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-luxury-gold text-sm tracking-[0.3em] uppercase font-poppins mb-3"
          >
            Our Curated Selection
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair text-white text-4xl md:text-6xl font-bold"
          >
            The <span className="gold-shimmer">Menu</span>
          </motion.h1>
          <div className="marble-divider mt-4 mb-8" />

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-md mx-auto relative px-2"
          >
            <Search size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-luxury-gold z-10" />
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-dark-navy/60 backdrop-blur-md border border-luxury-gold/30 rounded-full text-white font-poppins text-sm placeholder:text-white/40 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold transition-all duration-300 shadow-lg shadow-black/20"
            />
          </motion.div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="sticky top-20 z-50 bg-white/80 backdrop-blur-xl border-b border-charcoal/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 overflow-x-auto scrollbar-none">
          <div className="flex gap-2.5 min-w-max justify-start sm:justify-center px-2">
            {menuCategories.map((cat) => {
              const Icon = iconMap[cat.icon] || Flame;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => { setActiveCategory(cat.id); setSearchQuery(''); }}
                  className={`px-4.5 py-2.5 rounded-xl text-xs sm:text-sm font-poppins font-medium transition-all duration-300 whitespace-nowrap flex items-center gap-2 border ${
                    isActive
                      ? 'bg-royal-blue text-white border-luxury-gold/50 shadow-md shadow-royal-blue/15'
                      : 'bg-white/50 text-charcoal/70 border-charcoal/10 hover:bg-royal-blue/10 hover:text-royal-blue'
                  }`}
                  data-cursor="pointer"
                >
                  <Icon size={14} className={isActive ? 'text-luxury-gold' : 'text-charcoal/40'} />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section ref={ref} className="section-padding bg-marble">
        <div className="max-w-5xl mx-auto px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              {filteredItems.map((dish, i) => {
                const cartItem = cartItems.find(item => item.id === dish.id);
                const qty = cartItem ? cartItem.qty : 0;
                return (
                  <DishCard
                    key={dish.id}
                    dish={dish}
                    index={i}
                    qty={qty}
                    onAdd={() => addItem(dish)}
                    onUpdateQty={(val) => updateQty(dish.id, qty + val)}
                  />
                );
              })}
              {filteredItems.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-charcoal/30 font-poppins text-lg">No dishes found</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}

function DishCard({ dish, index, qty, onAdd, onUpdateQty }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      className="group glass-light rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 border border-charcoal/5 hover:border-luxury-gold/20 hover:shadow-xl hover:shadow-royal-blue/5 transition-all duration-300"
    >
      {/* Left Details Column */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          {/* Veg/Non-Veg indicator */}
          <div className={`w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 ${dish.isVeg ? 'border-success' : 'border-red-500'}`}>
            <div className={`w-1.5 h-1.5 rounded-full ${dish.isVeg ? 'bg-success' : 'bg-red-500'}`} />
          </div>
          {dish.featured && (
            <span className="bg-luxury-gold/10 text-luxury-gold text-[9px] font-poppins tracking-wider font-bold px-2 py-0.5 rounded uppercase">
              Chef's Special
            </span>
          )}
        </div>
        <h3 className="font-playfair text-charcoal text-base sm:text-lg font-bold truncate group-hover:text-royal-blue transition-colors duration-300">
          {dish.name}
        </h3>
        <p className="text-charcoal/50 font-poppins text-xs leading-relaxed mt-1 mb-3 max-w-xl line-clamp-2">
          {dish.description}
        </p>
        <div className="flex items-center gap-4">
          <span className="font-inter text-royal-blue text-base sm:text-lg font-bold">₹{dish.price}</span>
          <div className="flex items-center gap-1.5 text-charcoal/40 text-[11px] font-poppins bg-charcoal/5 px-2 py-0.5 rounded-full">
            <Clock size={11} className="text-luxury-gold shrink-0" />
            <span>{dish.prepTime}</span>
          </div>
        </div>
      </div>

      {/* Right Image + Overlapping ADD button */}
      <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 relative flex flex-col items-center">
        <div className="w-full h-full rounded-xl overflow-hidden bg-gradient-to-br from-dark-navy via-royal-blue/80 to-dark-navy flex items-center justify-center shadow-inner">
          <span className="font-playfair text-white/10 text-3xl font-bold select-none">{dish.name.charAt(0)}</span>
        </div>

        {/* Floating App-like Pill button */}
        <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 z-10 w-20 sm:w-24 h-8 bg-white border border-luxury-gold rounded-lg shadow-md flex items-center justify-between overflow-hidden">
          {qty > 0 ? (
            <>
              <button
                onClick={() => onUpdateQty(-1)}
                className="w-8 h-full flex items-center justify-center text-charcoal hover:bg-red-50 active:scale-90 transition-all font-bold"
                data-cursor="pointer"
              >
                <Minus size={12} className="text-charcoal" />
              </button>
              <span className="font-inter font-bold text-xs text-royal-blue select-none">{qty}</span>
              <button
                onClick={() => onUpdateQty(1)}
                className="w-8 h-full flex items-center justify-center text-royal-blue hover:bg-luxury-gold/10 active:scale-90 transition-all font-bold"
                data-cursor="pointer"
              >
                <Plus size={12} className="text-royal-blue" />
              </button>
            </>
          ) : (
            <button
              onClick={onAdd}
              className="w-full h-full flex items-center justify-center text-royal-blue hover:bg-luxury-gold/5 active:scale-95 transition-all font-poppins font-bold text-xs tracking-wider"
              data-cursor="pointer"
            >
              ADD
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
