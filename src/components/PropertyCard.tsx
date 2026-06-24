import { Link } from 'react-router-dom';
import { MapPin, Maximize, Star, Flame, Rocket, MessageCircle } from 'lucide-react';
import { saveLead, getStoredProperties } from '../data/mockData';
import type { Property } from '../data/mockData';

interface PropertyCardProps {
  property: Property;
  onSelectCompare?: (id: string) => void;
  isCompareSelected?: boolean;
  showCompare?: boolean;
}

export default function PropertyCard({ property, onSelectCompare, isCompareSelected, showCompare }: PropertyCardProps) {
  const whatsappMessage = encodeURIComponent(
    `Hi JSR Team,\nI am interested in Property ID ${property.id} - ${property.title}\nLocation: ${property.location}\nPrice: ${property.priceLabel}`
  );

  const handleWhatsAppClick = () => {
    const newLead = {
      id: 'L' + Math.floor(Math.random() * 90000 + 10000),
      propertyId: property.id,
      propertyName: property.title,
      name: 'Anonymous (WhatsApp Lead)',
      phone: property.ownerPhone,
      type: 'whatsapp' as const,
      date: new Date().toISOString().split('T')[0],
      message: `Clicked WhatsApp for ${property.title} (ID: ${property.id})`,
      status: 'new' as const
    };
    saveLead(newLead);
  };

  const handleViewDetailsClick = () => {
    const storedProps = getStoredProperties();
    const foundIdx = storedProps.findIndex(p => p.id === property.id);
    if (foundIdx >= 0) {
      storedProps[foundIdx].views = (storedProps[foundIdx].views || 0) + 1;
      localStorage.setItem('jsr_properties', JSON.stringify(storedProps));
    }
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md card-hover border border-gray-100 relative group">
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {property.featured && (
          <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500 text-white text-xs font-bold shadow-lg">
            <Star size={12} fill="white" /> Featured
          </span>
        )}
        {property.hotDeal && (
          <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-500 text-white text-xs font-bold shadow-lg">
            <Flame size={12} /> Hot Deal
          </span>
        )}
        {property.newlyAdded && (
          <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-500 text-white text-xs font-bold shadow-lg">
            <Rocket size={12} /> New
          </span>
        )}
      </div>

      {/* Property ID */}
      <div className="absolute top-3 right-3 z-10">
        <span className="px-2.5 py-1 rounded-full bg-primary-500/90 text-white text-xs font-bold backdrop-blur-sm">
          {property.id}
        </span>
      </div>

      {/* Image */}
      <Link to={`/property/${property.id}`}>
        <div className="relative h-48 overflow-hidden">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-3 left-3 text-white">
            <span className="text-xl font-bold drop-shadow-lg">{property.priceLabel}</span>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        <Link to={`/property/${property.id}`}>
          <h3 className="font-semibold text-gray-900 text-base mb-2 hover:text-primary-500 transition-colors line-clamp-1">
            {property.title}
          </h3>
        </Link>

        <div className="flex items-center gap-1 text-gray-500 text-sm mb-2">
          <MapPin size={14} className="text-red-400" />
          <span className="line-clamp-1">{property.location}</span>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          {property.bhk && (
            <span className="flex items-center gap-1">
              🛏️ {property.bhk} BHK
            </span>
          )}
          <span className="flex items-center gap-1">
            <Maximize size={14} /> {property.areaSqft} sq ft
          </span>
          {property.facing && (
            <span className="text-xs">🧭 {property.facing}</span>
          )}
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
          {property.amenities.slice(0, 3).map((a) => (
            <span key={a} className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 text-xs">
              {a}
            </span>
          ))}
          {property.amenities.length > 3 && (
            <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 text-xs">
              +{property.amenities.length - 3} more
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/${property.ownerPhone}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-whatsapp text-white text-sm font-semibold hover:bg-green-600 transition-all shadow-sm hover:shadow-md"
          >
            <MessageCircle size={16} /> WhatsApp
          </a>
          <Link
            to={`/property/${property.id}`}
            onClick={handleViewDetailsClick}
            className="flex-1 flex items-center justify-center py-2.5 rounded-xl bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-all shadow-sm hover:shadow-md"
          >
            View Details
          </Link>
          {showCompare && onSelectCompare && (
            <button
              onClick={() => onSelectCompare(property.id)}
              className={`p-2.5 rounded-xl border-2 transition-all ${
                isCompareSelected
                  ? 'border-accent-500 bg-accent-50 text-accent-600'
                  : 'border-gray-200 text-gray-400 hover:border-accent-400 hover:text-accent-500'
              }`}
              title="Compare"
            >
              <GitCompare size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function GitCompare({ size }: { size: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>
    </svg>
  );
}
