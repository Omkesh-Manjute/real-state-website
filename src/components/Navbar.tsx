import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, Building2, PlusCircle, GitCompare, LayoutDashboard, Calculator, Phone } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Properties', path: '/properties', icon: Building2 },
  { label: 'Sell Property', path: '/sell', icon: PlusCircle },
  { label: 'Compare', path: '/compare', icon: GitCompare },
  { label: 'EMI Calculator', path: '/emi-calculator', icon: Calculator },
  { label: 'Admin', path: '/admin', icon: LayoutDashboard },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <span className="text-white font-bold text-lg" style={{ fontFamily: 'Poppins' }}>JSR</span>
            </div>
            <div className="flex flex-col">
              <span className="text-primary-500 font-bold text-lg leading-tight" style={{ fontFamily: 'Poppins' }}>JSR Properties</span>
              <span className="text-[10px] text-gray-400 leading-tight tracking-wider uppercase">Gondia's #1 Property Hub</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-500 text-white shadow-md'
                      : 'text-gray-600 hover:bg-primary-50 hover:text-primary-500'
                  }`}
                >
                  <item.icon size={16} />
                  {item.label}
                </Link>
              );
            })}
            <a
              href="https://wa.me/919876543213?text=Hi%20JSR%20Team%2C%20I%20want%20to%20know%20about%20properties%20in%20Gondia"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 flex items-center gap-1.5 px-4 py-2 rounded-lg bg-whatsapp text-white text-sm font-semibold hover:bg-green-600 transition-all shadow-md hover:shadow-lg"
            >
              <Phone size={16} />
              WhatsApp
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 animate-fade-in">
          <div className="px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-primary-500 text-white'
                      : 'text-gray-600 hover:bg-primary-50'
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                </Link>
              );
            })}
            <a
              href="https://wa.me/919876543213?text=Hi%20JSR%20Team%2C%20I%20want%20to%20know%20about%20properties%20in%20Gondia"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-3 rounded-lg bg-whatsapp text-white text-sm font-semibold"
            >
              <Phone size={18} />
              WhatsApp Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
