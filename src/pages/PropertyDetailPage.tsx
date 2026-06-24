import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, MessageCircle, Calendar, Share2, ArrowLeft, CheckCircle, Phone, Star, Flame, Rocket, X } from 'lucide-react';
import { getStoredProperties, saveLead, saveSiteVisit } from '../data/mockData';
import PropertyCard from '../components/PropertyCard';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const properties = useMemo(() => getStoredProperties(), []);
  const property = properties.find((p) => p.id === id);
  const [showSiteVisit, setShowSiteVisit] = useState(false);
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('');
  const [visitName, setVisitName] = useState('');
  const [visitPhone, setVisitPhone] = useState('');
  const [visitBooked, setVisitBooked] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showShare, setShowShare] = useState(false);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-600 mb-2">Property Not Found</h2>
          <Link to="/properties" className="text-primary-500 font-semibold hover:underline">← Back to Properties</Link>
        </div>
      </div>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Hi JSR Team,\nI am interested in Property ID ${property.id}\n\nTitle: ${property.title}\nLocation: ${property.location}\nPrice: ${property.priceLabel}\n\nPlease share more details.`
  );

  const similarProperties = properties.filter(
    (p) => p.id !== property.id && (p.area === property.area || p.category === property.category)
  ).slice(0, 3);

  const handleWhatsAppInquiry = () => {
    if (!property) return;
    const newLead = {
      id: 'L' + Math.floor(Math.random() * 90000 + 10000),
      propertyId: property.id,
      propertyName: property.title,
      name: 'Anonymous (WhatsApp Inquiry)',
      phone: property.ownerPhone,
      type: 'whatsapp' as const,
      date: new Date().toISOString().split('T')[0],
      message: `WhatsApp Owner inquired for ID ${property.id}`,
      status: 'new' as const
    };
    saveLead(newLead);
  };

  const handleCallInquiry = () => {
    if (!property) return;
    const newLead = {
      id: 'L' + Math.floor(Math.random() * 90000 + 10000),
      propertyId: property.id,
      propertyName: property.title,
      name: 'Anonymous (Call Inquiry)',
      phone: property.ownerPhone,
      type: 'call' as const,
      date: new Date().toISOString().split('T')[0],
      message: `Phone Call Owner inquired for ID ${property.id}`,
      status: 'new' as const
    };
    saveLead(newLead);
  };

  const handleBookVisit = () => {
    if (visitDate && visitTime && visitName && visitPhone && property) {
      const newVisit = {
        id: 'SV' + Math.floor(Math.random() * 90000 + 10000),
        propertyId: property.id,
        propertyName: property.title,
        customerName: visitName,
        customerPhone: visitPhone,
        date: visitDate,
        time: visitTime,
        status: 'pending' as const,
        createdAt: new Date().toISOString().split('T')[0]
      };
      saveSiteVisit(newVisit);

      const newLead = {
        id: 'L' + Math.floor(Math.random() * 90000 + 10000),
        propertyId: property.id,
        propertyName: property.title,
        name: visitName,
        phone: visitPhone,
        type: 'site-visit' as const,
        date: new Date().toISOString().split('T')[0],
        message: `Booked site visit for ${visitDate} at ${visitTime}`,
        status: 'new' as const
      };
      saveLead(newLead);

      setVisitBooked(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="hero-gradient py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link to="/properties" className="flex items-center gap-2 text-white/80 hover:text-white text-sm transition-colors">
            <ArrowLeft size={16} /> Back to Properties
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowShare(!showShare)}
              className="flex items-center gap-1 text-white/80 hover:text-white text-sm"
            >
              <Share2 size={16} /> Share
            </button>
            <span className="px-3 py-1 rounded-full bg-white/20 text-white text-sm font-bold">{property.id}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-md">
              <div className="relative h-64 md:h-96">
                <img
                  src={property.images[selectedImage]}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {property.featured && (
                    <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-bold shadow-lg">
                      <Star size={12} fill="white" /> Featured
                    </span>
                  )}
                  {property.hotDeal && (
                    <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-red-500 text-white text-xs font-bold shadow-lg">
                      <Flame size={12} /> Hot Deal
                    </span>
                  )}
                  {property.newlyAdded && (
                    <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-blue-500 text-white text-xs font-bold shadow-lg">
                      <Rocket size={12} /> New
                    </span>
                  )}
                </div>
                <div className="absolute bottom-4 right-4">
                  <span className="px-3 py-1.5 rounded-lg bg-black/60 text-white text-sm font-bold backdrop-blur-sm">
                    {selectedImage + 1} / {property.images.length}
                  </span>
                </div>
              </div>
              {/* Thumbnail strip */}
              {property.images.length > 1 && (
                <div className="flex gap-2 p-3 bg-gray-50">
                  {property.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === i ? 'border-primary-500 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Property Details */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-1" style={{ fontFamily: 'Poppins' }}>
                    {property.title}
                  </h1>
                  <div className="flex items-center gap-1 text-gray-500">
                    <MapPin size={16} className="text-red-400" />
                    {property.location}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-primary-500">{property.priceLabel}</span>
                  {property.category === 'rental' && <span className="text-gray-400 text-sm block">per month</span>}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {property.bhk && (
                  <div className="bg-blue-50 rounded-xl p-3 text-center">
                    <span className="text-lg">🛏️</span>
                    <div className="font-bold text-gray-900">{property.bhk} BHK</div>
                    <div className="text-xs text-gray-500">Bedrooms</div>
                  </div>
                )}
                <div className="bg-green-50 rounded-xl p-3 text-center">
                  <span className="text-lg">📐</span>
                  <div className="font-bold text-gray-900">{property.areaSqft} sq ft</div>
                  <div className="text-xs text-gray-500">Area</div>
                </div>
                {property.facing && (
                  <div className="bg-amber-50 rounded-xl p-3 text-center">
                    <span className="text-lg">🧭</span>
                    <div className="font-bold text-gray-900">{property.facing}</div>
                    <div className="text-xs text-gray-500">Facing</div>
                  </div>
                )}
                <div className="bg-purple-50 rounded-xl p-3 text-center">
                  <span className="text-lg">🏷️</span>
                  <div className="font-bold text-gray-900">{property.subCategory}</div>
                  <div className="text-xs text-gray-500">Type</div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="font-bold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed">{property.description}</p>
              </div>

              {/* Amenities */}
              <div className="mb-6">
                <h3 className="font-bold text-gray-900 mb-3">Amenities</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {property.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle size={16} className="text-green-500 shrink-0" />
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>

              {/* Property ID Section */}
              <div className="bg-primary-50 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-xs text-primary-400 font-medium">Property ID</span>
                  <div className="text-xl font-bold text-primary-500">{property.id}</div>
                </div>
                <span className="text-xs text-gray-500">Reference this ID when inquiring</span>
              </div>
            </div>

            {/* Map Section */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <MapPin size={20} className="text-red-400" /> Location on Map
              </h3>
              <div className="bg-gray-100 rounded-xl h-64 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100" />
                <div className="relative text-center">
                  <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center mx-auto mb-2 shadow-lg">
                    <MapPin size={24} className="text-white" />
                  </div>
                  <p className="font-semibold text-gray-800">{property.area}</p>
                  <p className="text-sm text-gray-500">{property.location}</p>
                  <p className="text-xs text-gray-400 mt-1">Lat: {property.lat}, Lng: {property.lng}</p>
                </div>
              </div>
            </div>

            {/* Similar Properties */}
            {similarProperties.length > 0 && (
              <div>
                <h3 className="font-bold text-gray-900 mb-4 text-lg">Similar Properties</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {similarProperties.map((p) => (
                    <PropertyCard key={p.id} property={p} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - CTA & Contact */}
          <div className="space-y-4">
            {/* Price Card */}
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-20">
              <div className="text-center mb-4">
                <span className="text-3xl font-bold text-primary-500">{property.priceLabel}</span>
                {property.category === 'rental' && <span className="text-gray-400 text-sm">/month</span>}
              </div>

              {/* WhatsApp Button */}
              <a
                href={`https://wa.me/${property.ownerPhone}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppInquiry}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-whatsapp text-white font-bold text-base hover:bg-green-600 transition-all shadow-lg mb-3"
              >
                <MessageCircle size={20} /> WhatsApp Owner
              </a>

              {/* Call Button */}
              <a
                href={`tel:+${property.ownerPhone}`}
                onClick={handleCallInquiry}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-primary-500 text-white font-bold text-base hover:bg-primary-600 transition-all shadow-md mb-3"
              >
                <Phone size={20} /> Call Owner
              </a>

              {/* Site Visit Button */}
              <button
                onClick={() => setShowSiteVisit(true)}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-accent-500 text-white font-bold text-base hover:bg-accent-600 transition-all shadow-md mb-4"
              >
                <Calendar size={20} /> Book Site Visit
              </button>

              {/* Pre-filled message */}
              <div className="bg-gray-50 rounded-xl p-3 mb-4">
                <p className="text-xs text-gray-500 mb-1">Pre-filled WhatsApp message:</p>
                <p className="text-xs text-gray-700 leading-relaxed">
                  Hi JSR Team, I am interested in Property ID {property.id} - {property.title}. Location: {property.location}. Price: {property.priceLabel}. Please share more details.
                </p>
              </div>

              {/* Owner Info */}
              <div className="border-t border-gray-100 pt-4">
                <h4 className="font-semibold text-gray-900 mb-3">Owner Details</h4>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-500 font-bold text-lg">
                    {property.ownerName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{property.ownerName}</p>
                    <p className="text-sm text-gray-500">Property Owner</p>
                  </div>
                </div>
              </div>

              {/* Quick Info */}
              <div className="border-t border-gray-100 pt-4 mt-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Property ID</span>
                  <span className="font-bold text-primary-500">{property.id}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Category</span>
                  <span className="font-medium text-gray-700 capitalize">{property.category}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Type</span>
                  <span className="font-medium text-gray-700">{property.subCategory}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Status</span>
                  <span className="flex items-center gap-1 text-green-600 font-medium">
                    <CheckCircle size={14} /> Available
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Listed</span>
                  <span className="font-medium text-gray-700">{property.createdAt}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Site Visit Modal */}
      {showSiteVisit && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowSiteVisit(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            {visitBooked ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Visit Booked! 🎉</h3>
                <p className="text-gray-500 text-sm mb-4">
                  Your site visit for {property.id} has been scheduled. The owner will be notified via WhatsApp.
                </p>
                <button
                  onClick={() => { setShowSiteVisit(false); setVisitBooked(false); }}
                  className="px-6 py-2 rounded-lg gold-gradient text-white font-semibold"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">📅 Book Site Visit</h3>
                  <button onClick={() => setShowSiteVisit(false)} className="p-1 rounded-lg hover:bg-gray-100">
                    <X size={20} className="text-gray-400" />
                  </button>
                </div>

                <div className="bg-primary-50 rounded-lg p-3 mb-4">
                  <p className="text-sm font-medium text-primary-700">{property.title}</p>
                  <p className="text-xs text-primary-500">{property.id} • {property.location}</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                    <input
                      type="text"
                      value={visitName}
                      onChange={(e) => setVisitName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={visitPhone}
                      onChange={(e) => setVisitPhone(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="Enter phone number"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                      <input
                        type="date"
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                      <select
                        value={visitTime}
                        onChange={(e) => setVisitTime(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="">Select</option>
                        <option value="09:00">9:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="15:00">3:00 PM</option>
                        <option value="16:00">4:00 PM</option>
                        <option value="17:00">5:00 PM</option>
                      </select>
                    </div>
                  </div>
                  <button
                    onClick={handleBookVisit}
                    disabled={!visitDate || !visitTime || !visitName || !visitPhone}
                    className="w-full py-3 rounded-xl gold-gradient text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Confirm Site Visit
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Share Modal */}
      {showShare && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowShare(false)}>
          <div className="bg-white rounded-2xl max-w-sm w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">Share Property</h3>
              <button onClick={() => setShowShare(false)} className="p-1 rounded-lg hover:bg-gray-100">
                <X size={20} className="text-gray-400" />
              </button>
            </div>
            <div className="space-y-3">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`Check out this property: ${property.title} - ${property.priceLabel} at ${property.location}. Property ID: ${property.id}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-green-50 text-green-700 font-medium hover:bg-green-100 transition-colors"
              >
                💬 Share on WhatsApp
              </a>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(`${window.location.origin}/property/${property.id}`);
                  alert('Link copied!');
                }}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-gray-50 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
              >
                🔗 Copy Link
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
