import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { OrderProvider } from './context/OrderContext';
import { CartProvider } from './context/CartContext';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import TableOrderingPage from './pages/TableOrderingPage';
import ReceptionistDashboard from './pages/ReceptionistDashboard';

function App() {
  return (
    <BrowserRouter>
      <OrderProvider>
        <CartProvider>
          <CustomCursor />
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/menu/:tableId" element={<TableOrderingPage />} />
            <Route path="/order" element={<ReceptionistDashboard />} />
          </Routes>
          <Footer />
        </CartProvider>
      </OrderProvider>
    </BrowserRouter>
  );
}

export default App;
