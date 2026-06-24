import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center">
                <span className="text-white font-bold text-lg" style={{ fontFamily: 'Poppins' }}>JSR</span>
              </div>
              <div>
                <span className="font-bold text-lg" style={{ fontFamily: 'Poppins' }}>JSR Properties</span>
                <p className="text-[10px] text-gray-400 tracking-wider uppercase">Gondia's #1 Property Hub</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Your trusted partner for all real estate needs in Gondia. Buy, Sell, or Rent properties with confidence.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500 transition-colors text-lg">
                📸
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 transition-colors text-lg">
                👍
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-600 transition-colors text-lg">
                ▶️
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-base mb-4" style={{ fontFamily: 'Poppins' }}>Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Buy Properties', path: '/properties?category=residential' },
                { label: 'Rent Properties', path: '/properties?category=rental' },
                { label: 'Sell Property', path: '/sell' },
                { label: 'Compare Properties', path: '/compare' },
                { label: 'EMI Calculator', path: '/emi-calculator' },
              ].map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-gray-400 text-sm hover:text-accent-400 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Areas */}
          <div>
            <h3 className="font-semibold text-base mb-4" style={{ fontFamily: 'Poppins' }}>Popular Areas</h3>
            <ul className="space-y-2.5">
              {['Gondia City', 'Ganesh Nagar', 'Rail Toli', 'Ram Nagar', 'Fulchur', 'Karanja'].map((area) => (
                <li key={area}>
                  <Link to={`/properties?area=${encodeURIComponent(area)}`} className="text-gray-400 text-sm hover:text-accent-400 transition-colors">
                    📍 {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-base mb-4" style={{ fontFamily: 'Poppins' }}>Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin size={16} className="mt-0.5 shrink-0 text-accent-400" />
                JSR Properties, Near Railway Station, Gondia - 441614
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Phone size={16} className="shrink-0 text-accent-400" />
                +91 98765 43213
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Mail size={16} className="shrink-0 text-accent-400" />
                info@jsrpropertiesgondia.com
              </li>
            </ul>
            <a
              href="https://wa.me/919876543213"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-whatsapp text-white text-sm font-semibold hover:bg-green-600 transition-all"
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 JSR Properties Gondia. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>🔒 100% Verified Properties</span>
            <span>⚡ Instant WhatsApp Connect</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function MessageCircle({ size }: { size: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>
    </svg>
  );
}
