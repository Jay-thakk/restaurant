import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChefHat, Clock, CheckCircle2, AlertCircle, Trash2, Search,
  UtensilsCrossed, IndianRupee, Users, TrendingUp, Bell, Filter,
  ArrowRight
} from 'lucide-react';
import { useOrders } from '../context/OrderContext';

const STATUS_CONFIG = {
  pending: { label: 'Pending', color: 'bg-amber-500', textColor: 'text-amber-500', bgLight: 'bg-amber-50', icon: AlertCircle },
  preparing: { label: 'Preparing', color: 'bg-royal-blue', textColor: 'text-royal-blue', bgLight: 'bg-blue-50', icon: ChefHat },
  served: { label: 'Served', color: 'bg-luxury-gold', textColor: 'text-luxury-gold', bgLight: 'bg-amber-50', icon: UtensilsCrossed },
  completed: { label: 'Completed', color: 'bg-success', textColor: 'text-success', bgLight: 'bg-green-50', icon: CheckCircle2 },
};

const STATUS_FLOW = ['pending', 'preparing', 'served', 'completed'];

export default function ReceptionistDashboard() {
  const { orders, updateOrderStatus, clearOrders } = useOrders();
  const [filterStatus, setFilterStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [newOrderFlash, setNewOrderFlash] = useState(false);
  const prevCountRef = useRef(orders.length);

  // Flash notification when new order arrives
  useEffect(() => {
    if (orders.length > prevCountRef.current) {
      setNewOrderFlash(true);
      // Play a subtle chime (using Web Audio API)
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 880;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.5);
      } catch (e) {
        // Audio not available
      }
      setTimeout(() => setNewOrderFlash(false), 2000);
    }
    prevCountRef.current = orders.length;
  }, [orders.length]);

  const filteredOrders = orders.filter(order => {
    const matchStatus = filterStatus === 'all' || order.status === filterStatus;
    const matchSearch = search === '' ||
      order.table.toLowerCase().includes(search.toLowerCase()) ||
      order.id.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const activeOrders = orders.filter(o => o.status !== 'completed');
  const todayRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const activeTables = new Set(activeOrders.map(o => o.table)).size;
  const pendingCount = orders.filter(o => o.status === 'pending').length;

  const advanceStatus = (orderId, currentStatus) => {
    const idx = STATUS_FLOW.indexOf(currentStatus);
    if (idx < STATUS_FLOW.length - 1) {
      updateOrderStatus(orderId, STATUS_FLOW[idx + 1]);
    }
  };

  const formatTime = (iso) => {
    const d = new Date(iso);
    return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  return (
    <main className="min-h-screen bg-marble pt-24">
      {/* Header */}
      <section className="bg-dark-navy py-10 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-navy via-royal-blue/20 to-dark-navy" />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-3 h-3 rounded-full ${newOrderFlash ? 'bg-success animate-ping' : 'bg-success'}`} />
              <span className="text-white/60 font-poppins text-sm">Live Dashboard</span>
            </div>
            <h1 className="font-playfair text-white text-3xl md:text-4xl font-bold">
              Order <span className="gold-text">Dashboard</span>
            </h1>
            <p className="text-white/40 font-poppins text-sm mt-1">Receptionist View — Real-time order tracking</p>
          </div>
          <div className="flex items-center gap-3">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={clearOrders}
              className="btn-luxury btn-luxury-outline text-xs py-2 px-4"
              data-cursor="pointer"
            >
              <Trash2 size={14} /> Clear All
            </motion.button>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="max-w-7xl mx-auto px-6 -mt-6 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: IndianRupee, label: "Today's Revenue", value: `₹${todayRevenue.toLocaleString()}`, color: 'text-success' },
            { icon: Users, label: 'Active Tables', value: activeTables, color: 'text-royal-blue' },
            { icon: Bell, label: 'Pending Orders', value: pendingCount, color: 'text-amber-500' },
            { icon: TrendingUp, label: 'Total Orders', value: orders.length, color: 'text-luxury-gold' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass-light rounded-xl p-5 shadow-sm border border-charcoal/5 hover:border-luxury-gold/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg bg-marble flex items-center justify-center`}>
                  <stat.icon size={20} className={stat.color} />
                </div>
                <div>
                  <p className="text-charcoal/40 font-poppins text-xs">{stat.label}</p>
                  <p className={`font-inter text-xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-6 mt-8">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          {/* Status Filters */}
          <div className="flex gap-2 overflow-x-auto">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-full text-xs font-poppins font-medium transition-all duration-300 whitespace-nowrap ${
                filterStatus === 'all' ? 'bg-dark-navy text-white' : 'bg-white text-charcoal/60 border border-charcoal/10'
              }`}
              data-cursor="pointer"
            >
              All ({orders.length})
            </button>
            {STATUS_FLOW.map(status => {
              const config = STATUS_CONFIG[status];
              const cnt = orders.filter(o => o.status === status).length;
              return (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-full text-xs font-poppins font-medium transition-all duration-300 whitespace-nowrap ${
                    filterStatus === status ? `${config.color} text-white` : `bg-white ${config.textColor} border border-charcoal/10`
                  }`}
                  data-cursor="pointer"
                >
                  {config.label} ({cnt})
                </button>
              );
            })}
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/30" />
            <input
              type="text"
              placeholder="Search table or order..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-charcoal/10 rounded-xl text-charcoal font-poppins text-sm placeholder:text-charcoal/30 focus:outline-none focus:border-royal-blue/30 transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Orders Grid */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        {filteredOrders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-marble flex items-center justify-center mb-4">
              <UtensilsCrossed size={32} className="text-charcoal/20" />
            </div>
            <p className="text-charcoal/40 font-poppins text-lg">No orders yet</p>
            <p className="text-charcoal/25 font-poppins text-sm mt-1">Orders placed via the Scan & Order demo will appear here in real-time</p>
          </motion.div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence>
              {filteredOrders.map((order, i) => {
                const config = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
                const StatusIcon = config.icon;
                return (
                  <motion.div
                    key={order.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: i * 0.04 }}
                    className={`glass-light rounded-2xl overflow-hidden shadow-sm border border-charcoal/5 hover:border-luxury-gold/30 hover:shadow-lg transition-all duration-300 ${
                      order.status === 'pending' ? 'ring-2 ring-amber-200' : ''
                    }`}
                  >
                    {/* Order Header */}
                    <div className="px-5 py-4 flex items-center justify-between border-b border-charcoal/5">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-playfair text-charcoal font-semibold text-base">{order.table}</span>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-poppins font-medium ${config.bgLight} ${config.textColor}`}>
                            <StatusIcon size={10} />
                            {config.label}
                          </span>
                        </div>
                        <p className="text-charcoal/30 font-poppins text-[11px] mt-0.5">
                          {order.id} • {formatTime(order.timestamp)}
                        </p>
                      </div>
                      <span className="font-inter text-royal-blue text-lg font-bold">₹{order.total}</span>
                    </div>

                    {/* Items */}
                    <div className="px-5 py-3 space-y-2 max-h-40 overflow-y-auto">
                      {order.items.map((item, j) => (
                        <div key={j} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-sm border flex items-center justify-center ${item.isVeg ? 'border-success' : 'border-red-500'}`}>
                              <div className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-success' : 'bg-red-500'}`} />
                            </div>
                            <span className="font-poppins text-charcoal/70 text-xs">{item.name}</span>
                          </div>
                          <span className="font-inter text-charcoal/40 text-xs">×{item.qty}</span>
                        </div>
                      ))}
                    </div>

                    {/* Action */}
                    {order.status !== 'completed' && (
                      <div className="px-5 py-3 border-t border-charcoal/5">
                        <motion.button
                          whileTap={{ scale: 0.97 }}
                          onClick={() => advanceStatus(order.id, order.status)}
                          className={`w-full py-2.5 rounded-xl text-xs font-poppins font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                            order.status === 'pending'
                              ? 'bg-royal-blue text-white hover:bg-royal-blue/90'
                              : order.status === 'preparing'
                              ? 'bg-luxury-gold text-dark-navy hover:bg-luxury-gold/90'
                              : 'bg-success text-white hover:bg-success/90'
                          }`}
                          data-cursor="pointer"
                        >
                          {order.status === 'pending' && <><ChefHat size={14} /> Start Preparing</>}
                          {order.status === 'preparing' && <><UtensilsCrossed size={14} /> Mark as Served</>}
                          {order.status === 'served' && <><CheckCircle2 size={14} /> Complete Order</>}
                          <ArrowRight size={12} />
                        </motion.button>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </section>
    </main>
  );
}
