import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PropertyListPage from './pages/PropertyListPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import SellerPage from './pages/SellerPage';
import ComparePage from './pages/ComparePage';
import AdminDashboard from './pages/AdminDashboard';
import EMICalculatorPage from './pages/EMICalculatorPage';
import { MessageCircle } from 'lucide-react';

function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919876543213?text=Hi%20JSR%20Team%2C%20I%20want%20to%20know%20about%20properties%20in%20Gondia"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float w-14 h-14 rounded-full bg-whatsapp flex items-center justify-center shadow-lg hover:bg-green-600 transition-all hover:scale-110"
      title="Chat with JSR Team on WhatsApp"
    >
      <MessageCircle size={28} className="text-white" />
    </a>
  );
}

function ScrollToTop() {
  // Simple scroll to top on route change using hash router
  // The HashRouter handles this automatically in most cases
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/properties" element={<PropertyListPage />} />
            <Route path="/property/:id" element={<PropertyDetailPage />} />
            <Route path="/sell" element={<SellerPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/emi-calculator" element={<EMICalculatorPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </HashRouter>
  );
}
