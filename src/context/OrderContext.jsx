import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const OrderContext = createContext();

const ORDERS_KEY = 'allen_restaurant_orders';

function loadOrders() {
  try {
    const data = localStorage.getItem(ORDERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  // Dispatch a custom event so other tabs/components pick it up
  window.dispatchEvent(new Event('allen_orders_updated'));
}

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(loadOrders);

  // Listen for cross-tab localStorage changes AND same-tab custom events
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === ORDERS_KEY) {
        setOrders(loadOrders());
      }
    };
    const handleCustom = () => setOrders(loadOrders());

    window.addEventListener('storage', handleStorage);
    window.addEventListener('allen_orders_updated', handleCustom);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('allen_orders_updated', handleCustom);
    };
  }, []);

  const placeOrder = useCallback((order) => {
    const newOrder = {
      ...order,
      id: `ORD-${Date.now()}`,
      timestamp: new Date().toISOString(),
      status: 'pending',
    };
    const updated = [newOrder, ...loadOrders()];
    saveOrders(updated);
    setOrders(updated);
    return newOrder;
  }, []);

  const updateOrderStatus = useCallback((orderId, status) => {
    const current = loadOrders();
    const updated = current.map(o => o.id === orderId ? { ...o, status } : o);
    saveOrders(updated);
    setOrders(updated);
  }, []);

  const clearOrders = useCallback(() => {
    saveOrders([]);
    setOrders([]);
  }, []);

  return (
    <OrderContext.Provider value={{ orders, placeOrder, updateOrderStatus, clearOrders }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrders must be used within OrderProvider');
  return ctx;
}
