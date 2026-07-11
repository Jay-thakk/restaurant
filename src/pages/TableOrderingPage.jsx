import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Plus, Minus, ShoppingCart, X, Trash2, CheckCircle2, ChefHat, Sparkles, Flame, Soup, Leaf, Pizza, IceCream, Coffee } from 'lucide-react';
import { menuItems, menuCategories } from '../data/restaurantData';
import { useOrders } from '../context/OrderContext';

const iconMap = {
  Flame: Flame,
  ChefHat: ChefHat,
  Soup: Soup,
  Leaf: Leaf,
  Pizza: Pizza,
  IceCreamCone: IceCream,
  Coffee: Coffee,
};

export default function TableOrderingPage() {
  const { tableId } = useParams();
  const tableName = tableId
    ? tableId.replaceAll('-', ' ').replace(/\b\w/g, c => c.toUpperCase())
    : 'Table 01';
  const [cart, setCart] = useState([]);
  const [activeCategory, setActiveCategory] = useState('starters');
  const [cartOpen, setCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const { placeOrder } = useOrders();

  const addToCart = (item) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === item.id);
      if (exists) return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart(prev => {
      return prev.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter(i => i.qty > 0);
    });
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const count = cart.reduce((sum, i) => sum + i.qty, 0);

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    placeOrder({
      table: tableName,
      items: cart.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, isVeg: i.isVeg })),
      total,
    });
    setOrderPlaced(true);
    setCart([]);
    setCartOpen(false);
  };

  const filtered = menuItems.filter(i => i.category === activeCategory);

  if (orderPlaced) {
    return (
      <main className="min-h-screen bg-dark-navy flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center max-w-md"
        >
          {/* Success animation */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-24 h-24 mx-auto rounded-full bg-success/20 flex items-center justify-center mb-6"
          >
            <CheckCircle2 size={48} className="text-success" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-playfair text-white text-3xl md:text-4xl font-bold mb-3"
          >
            Order Placed!
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="glass-dark rounded-2xl p-6 mb-6"
          >
            <p className="text-luxury-gold font-poppins text-sm tracking-wider uppercase mb-1">{tableName}</p>
            <div className="flex items-center justify-center gap-2 text-white/60">
              <ChefHat size={16} />
              <span className="font-poppins text-sm">Preparing your meal...</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex items-center justify-center gap-2 text-white/30"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles size={14} />
            </motion.div>
            <span className="font-poppins text-xs">Your order has been sent to the kitchen</span>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            onClick={() => setOrderPlaced(false)}
            className="btn-luxury btn-luxury-outline mt-8"
          >
            Order More
          </motion.button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-marble pt-24 pb-24 relative">
      {/* Header */}
      <section className="bg-dark-navy py-10 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-navy via-royal-blue/20 to-dark-navy" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 glass-dark rounded-full px-4 py-1.5 mb-4">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-white text-xs font-poppins tracking-wider">{tableName}</span>
          </div>
          <h1 className="font-playfair text-white text-3xl md:text-4xl font-bold">
            Digital <span className="gold-text">Menu</span>
          </h1>
          <p className="text-white/50 font-poppins text-sm mt-2">Browse, add, and place your order</p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="sticky top-20 z-50 bg-white/85 backdrop-blur-xl border-b border-charcoal/5">
        <div className="max-w-5xl mx-auto px-4 py-3 overflow-x-auto scrollbar-none">
          <div className="flex gap-2.5 min-w-max justify-start sm:justify-center">
            {menuCategories.map((cat) => {
              const Icon = iconMap[cat.icon] || Flame;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4.5 py-2.5 rounded-xl text-xs font-poppins font-medium transition-all duration-300 whitespace-nowrap flex items-center gap-2 border ${
                    isActive
                      ? 'bg-royal-blue text-white border-luxury-gold/50 shadow-md shadow-royal-blue/15'
                      : 'bg-white/50 text-charcoal/70 border-charcoal/10 hover:bg-royal-blue/10 hover:text-royal-blue'
                  }`}
                  data-cursor="pointer"
                >
                  <Icon size={13} className={isActive ? 'text-luxury-gold' : 'text-charcoal/40'} />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            {filtered.map((dish, i) => {
              const inCart = cart.find(c => c.id === dish.id);
              const qty = inCart ? inCart.qty : 0;
              return (
                <motion.div
                  key={dish.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="group glass-light rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 border border-charcoal/5 hover:border-luxury-gold/20 hover:shadow-xl hover:shadow-royal-blue/5 transition-all duration-300"
                >
                  {/* Left Details Column */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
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
                            onClick={() => updateQty(dish.id, -1)}
                            className="w-8 h-full flex items-center justify-center text-charcoal hover:bg-red-50 active:scale-90 transition-all font-bold"
                            data-cursor="pointer"
                          >
                            <Minus size={12} className="text-charcoal" />
                          </button>
                          <span className="font-inter font-bold text-xs text-royal-blue select-none">{qty}</span>
                          <button
                            onClick={() => updateQty(dish.id, 1)}
                            className="w-8 h-full flex items-center justify-center text-royal-blue hover:bg-luxury-gold/10 active:scale-90 transition-all font-bold"
                            data-cursor="pointer"
                          >
                            <Plus size={12} className="text-royal-blue" />
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => addToCart(dish)}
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
            })}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Floating Cart Button */}
      {count > 0 && (
        <motion.button
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-royal-blue text-white px-8 py-4 rounded-2xl shadow-2xl shadow-royal-blue/30 flex items-center gap-3 font-poppins"
          onClick={() => setCartOpen(true)}
          data-cursor="pointer"
        >
          <ShoppingCart size={20} />
          <span className="font-semibold text-sm">{count} items</span>
          <span className="text-white/60">•</span>
          <span className="font-inter font-bold">₹{total}</span>
        </motion.button>
      )}

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[998]"
              onClick={() => setCartOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[999] shadow-2xl flex flex-col"
            >
              {/* Cart Header */}
              <div className="px-6 py-5 border-b border-charcoal/5 flex items-center justify-between">
                <div>
                  <h2 className="font-playfair text-charcoal text-xl font-bold">Your Order</h2>
                  <p className="text-charcoal/40 font-poppins text-xs">{tableName} • {count} items</p>
                </div>
                <button onClick={() => setCartOpen(false)} className="w-9 h-9 rounded-full bg-marble flex items-center justify-center" data-cursor="pointer">
                  <X size={18} className="text-charcoal" />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center gap-4 bg-marble rounded-xl p-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-dark-navy to-royal-blue flex items-center justify-center shrink-0">
                      <span className="font-playfair text-white/40 text-lg">{item.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-poppins text-charcoal text-sm font-medium truncate">{item.name}</h4>
                      <p className="font-inter text-royal-blue text-sm font-bold">₹{item.price * item.qty}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(item.id, -1)} className="w-7 h-7 rounded-full bg-white border border-charcoal/10 flex items-center justify-center" data-cursor="pointer">
                        <Minus size={12} />
                      </button>
                      <span className="font-inter text-sm font-semibold w-4 text-center">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="w-7 h-7 rounded-full bg-luxury-gold flex items-center justify-center text-dark-navy" data-cursor="pointer">
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cart Footer */}
              <div className="px-6 py-5 border-t border-charcoal/5">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-poppins text-charcoal/60 text-sm">Total</span>
                  <span className="font-inter text-charcoal text-2xl font-bold">₹{total}</span>
                </div>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={handlePlaceOrder}
                  className="w-full btn-luxury btn-luxury-primary justify-center text-sm"
                  data-cursor="pointer"
                >
                  Place Order
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
