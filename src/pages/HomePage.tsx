import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, MapPin, Building2, TrendingUp, Play, Star, ChevronRight, Phone } from 'lucide-react';
import { getStoredProperties, AREAS, CATEGORIES, INSTAGRAM_REELS, SEARCH_SUGGESTIONS } from '../data/mockData';
import PropertyCard from '../components/PropertyCard';

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState<'buy' | 'sell' | 'rent'>('buy');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState(SEARCH_SUGGESTIONS);
  const [currentSuggestion, setCurrentSuggestion] = useState(0);
  const [activeReel, setActiveReel] = useState<typeof INSTAGRAM_REELS[0] | null>(null);

  const properties = useMemo(() => getStoredProperties(), []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSuggestion((prev) => (prev + 1) % SEARCH_SUGGESTIONS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (searchQuery.length > 0) {
      const filtered = SEARCH_SUGGESTIONS.filter((s) =>
        s.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredSuggestions(filtered.length > 0 ? filtered : SEARCH_SUGGESTIONS);
    } else {
      setFilteredSuggestions(SEARCH_SUGGESTIONS);
    }
  }, [searchQuery]);

  const handleSearch = (query?: string) => {
    const q = query || searchQuery;
    navigate(`/properties?search=${encodeURIComponent(q)}&type=${searchType}`);
    setShowSuggestions(false);
  };

  const featuredProperties = properties.filter((p) => p.featured).slice(0, 4);
  const hotDeals = properties.filter((p) => p.hotDeal).slice(0, 3);
  const newProperties = properties.filter((p) => p.newlyAdded).slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* ===== HERO SECTION ===== */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-30"
            style={{ backgroundImage: 'url("/1_0002_Residential-A-1.jpg")' }}
          />
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
          <div className="absolute top-40 right-40 w-48 h-48 bg-accent-400/5 rounded-full blur-2xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center mb-10 animate-slide-up relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-accent-300 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
              Gondia's #1 Property Platform
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4" style={{ fontFamily: 'Poppins' }}>
              Find Your Dream
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-300"> Property </span>
              in Gondia
            </h1>
            <p className="text-lg md:text-xl text-blue-200 max-w-2xl mx-auto mb-8">
              Buy, Sell, or Rent properties with instant WhatsApp connect. Verified listings across Gondia city.
            </p>

            {/* Search Type Tabs */}
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-xl p-1 mb-6">
              {(['buy', 'sell', 'rent'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setSearchType(type)}
                  className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    searchType === type
                      ? 'bg-white text-primary-500 shadow-lg'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {type === 'buy' ? '🏠 Buy' : type === 'sell' ? '🏷️ Sell' : '🔑 Rent'}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="flex items-center bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="flex-1 flex items-center px-5">
                  <Search size={20} className="text-gray-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder={SEARCH_SUGGESTIONS[currentSuggestion]}
                    className="w-full px-4 py-4 text-gray-800 text-base outline-none placeholder:text-gray-400"
                  />
                </div>
                <button
                  onClick={() => handleSearch()}
                  className="m-2 px-6 py-3 rounded-xl gold-gradient text-white font-semibold hover:opacity-90 transition-all shadow-md"
                >
                  Search
                </button>
              </div>

              {/* Search Suggestions Dropdown */}
              {showSuggestions && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50">
                  {filteredSuggestions.slice(0, 5).map((suggestion, i) => (
                    <button
                      key={i}
                      onMouseDown={() => handleSearch(suggestion)}
                      className="w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-primary-50 flex items-center gap-2 transition-colors"
                    >
                      <Search size={14} className="text-gray-400" />
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 max-w-3xl mx-auto">
            {[
              { label: 'Properties', value: '120+', icon: Building2 },
              { label: 'Areas Covered', value: '11+', icon: MapPin },
              { label: 'Happy Clients', value: '500+', icon: Star },
              { label: 'Deals Closed', value: '80+', icon: TrendingUp },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <stat.icon size={24} className="text-accent-400 mx-auto mb-1" />
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-blue-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROPERTY CATEGORIES ===== */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
              Browse by Category
            </h2>
            <p className="text-gray-500">Find exactly what you're looking for</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={`/properties?category=${cat.name.toLowerCase()}`}
                className="group relative bg-white rounded-2xl p-6 shadow-md card-hover overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className="relative z-10">
                  <span className="text-4xl mb-3 block">{cat.icon}</span>
                  <h3 className="font-bold text-lg text-gray-900 group-hover:text-white transition-colors mb-2">{cat.name}</h3>
                  <div className="space-y-1">
                    {cat.subTypes.map((sub) => (
                      <span key={sub} className="block text-sm text-gray-500 group-hover:text-white/80 transition-colors">{sub}</span>
                    ))}
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary-500 group-hover:text-accent-300 transition-colors">
                    Explore <ChevronRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROPERTIES ===== */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
                ⭐ Featured Properties
              </h2>
              <p className="text-gray-500">Hand-picked premium listings in Gondia</p>
            </div>
            <Link to="/properties?featured=true" className="hidden md:flex items-center gap-1 text-primary-500 font-semibold hover:text-primary-600 transition-colors">
              View All <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/properties?featured=true" className="inline-flex items-center gap-1 text-primary-500 font-semibold">
              View All Featured <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== LOCAL AREA SEARCH ===== */}
      <section className="py-16 bg-primary-800 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Poppins' }}>
              📍 Explore Areas in Gondia
            </h2>
            <p className="text-blue-200">Search properties by popular localities</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {AREAS.map((area) => (
              <Link
                key={area.name}
                to={`/properties?area=${encodeURIComponent(area.name)}`}
                className="group bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all card-hover border border-white/5"
              >
                <span className="text-2xl mb-2 block">{area.emoji}</span>
                <h3 className="font-semibold text-white text-sm mb-1 group-hover:text-accent-300 transition-colors">{area.name}</h3>
                <p className="text-xs text-blue-300 mb-1">{area.propertyCount} properties</p>
                <p className="text-xs text-accent-400 font-medium">Avg {area.avgPrice}</p>
              </Link>
            ))}
          </div>

          {/* Search Examples */}
          <div className="mt-10 text-center">
            <p className="text-blue-200 text-sm mb-4">Try searching:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {SEARCH_SUGGESTIONS.slice(0, 4).map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => navigate(`/properties?search=${encodeURIComponent(suggestion)}`)}
                  className="px-4 py-2 rounded-full bg-white/10 text-white text-sm hover:bg-accent-500/30 transition-colors border border-white/10"
                >
                  🔍 {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOT DEALS ===== */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
                🔥 Hot Deals
              </h2>
              <p className="text-gray-500">Limited time offers you can't miss</p>
            </div>
            <Link to="/properties?hotDeal=true" className="hidden md:flex items-center gap-1 text-red-500 font-semibold hover:text-red-600 transition-colors">
              See All Deals <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hotDeals.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== INTERACTIVE MAP SECTION ===== */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
              🗺️ Interactive Gondia Map
            </h2>
            <p className="text-gray-500">Click on any area to explore properties</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            {/* SVG Map of Gondia */}
            <div className="relative">
              <svg viewBox="0 0 800 500" className="w-full h-auto" style={{ maxHeight: '500px' }}>
                {/* Background */}
                <rect width="800" height="500" fill="#f0f9ff" rx="16" />
                
                {/* Gondia District outline */}
                <path d="M150,100 L650,100 L700,200 L680,350 L600,420 L200,420 L120,350 L100,200 Z" 
                  fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" strokeDasharray="8,4" />
                
                {/* Areas as clickable circles */}
                {[
                  { name: 'Gondia City', x: 400, y: 220, count: 18 },
                  { name: 'Rail Toli', x: 350, y: 170, count: 12 },
                  { name: 'Ganesh Nagar', x: 470, y: 180, count: 15 },
                  { name: 'Ram Nagar', x: 310, y: 260, count: 10 },
                  { name: 'Fulchur', x: 530, y: 280, count: 8 },
                  { name: 'Karanja', x: 250, y: 310, count: 9 },
                  { name: 'Tirora', x: 200, y: 200, count: 7 },
                  { name: 'Tumsar Road', x: 170, y: 280, count: 6 },
                  { name: 'Katangi Road', x: 580, y: 200, count: 5 },
                  { name: 'Arjuni', x: 600, y: 340, count: 4 },
                  { name: 'Goregaon', x: 280, y: 380, count: 6 },
                ].map((area) => (
                  <g key={area.name} className="cursor-pointer" onClick={() => navigate(`/properties?area=${encodeURIComponent(area.name)}`)}>
                    <circle cx={area.x} cy={area.y} r="30" fill="#1e3a5f" opacity="0.15" />
                    <circle cx={area.x} cy={area.y} r="20" fill="#1e3a5f" opacity="0.3" />
                    <circle cx={area.x} cy={area.y} r="8" fill="#f59e0b" className="animate-pulse" />
                    <text x={area.x} y={area.y - 35} textAnchor="middle" fill="#1e3a5f" fontSize="12" fontWeight="600">{area.name}</text>
                    <text x={area.x} y={area.y + 42} textAnchor="middle" fill="#64748b" fontSize="10">{area.count} properties</text>
                  </g>
                ))}
                
                {/* Railway line */}
                <path d="M100,200 L700,200" stroke="#ef4444" strokeWidth="2" strokeDasharray="10,5" />
                <text x="700" y="190" fill="#ef4444" fontSize="10" fontWeight="500">Railway Line</text>
                
                {/* Title */}
                <text x="400" y="470" textAnchor="middle" fill="#64748b" fontSize="14" fontWeight="500">
                  Click any area pin to see properties →
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ===== INSTAGRAM REELS ===== */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-50 text-pink-600 text-sm font-medium mb-4">
              📸 Latest Property Videos
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
              Instagram Reels
            </h2>
            <p className="text-gray-500">Watch property walkthroughs and virtual tours</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {INSTAGRAM_REELS.map((reel) => (
              <a
                key={reel.id}
                href={reel.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  // Fallback to first reel's URL if the link is '#' so demo reels play nicely
                  const playLink = reel.link && reel.link !== '#' ? reel.link : INSTAGRAM_REELS[0].link;
                  setActiveReel({
                    ...reel,
                    link: playLink
                  });
                }}
                className="group relative bg-white rounded-xl overflow-hidden shadow-md card-hover cursor-pointer"
              >
                <div className="relative h-48 md:h-56">
                  <img
                    src={reel.thumbnail}
                    alt={reel.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/50 transition-all group-hover:scale-110">
                      <Play size={20} className="text-white ml-1" fill="white" />
                    </div>
                  </div>

                  {/* Instagram badge */}
                  <div className="absolute top-2 left-2">
                    <span className="px-2 py-0.5 rounded-md bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold">
                      📸 Reel
                    </span>
                  </div>

                  {/* Views */}
                  <div className="absolute top-2 right-2">
                    <span className="px-2 py-0.5 rounded-md bg-black/50 text-white text-xs">
                      👁 {reel.views}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-white text-xs font-medium line-clamp-2">{reel.title}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWLY ADDED ===== */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
                🚀 Newly Added
              </h2>
              <p className="text-gray-500">Fresh listings just added</p>
            </div>
            <Link to="/properties?new=true" className="hidden md:flex items-center gap-1 text-primary-500 font-semibold hover:text-primary-600 transition-colors">
              View All <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE JSR ===== */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
              Why Choose JSR Properties?
            </h2>
            <p className="text-gray-500">Gondia's most trusted property platform</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '⚡', title: 'Instant WhatsApp Connect', desc: 'Connect with property owners directly via WhatsApp in one click', color: 'bg-green-50 border-green-200' },
              { icon: '🔒', title: 'Verified Properties', desc: 'Every listing is verified by our team for authenticity', color: 'bg-blue-50 border-blue-200' },
              { icon: '📊', title: 'Property ID Tracking', desc: 'Unique property IDs for easy tracking and reference', color: 'bg-purple-50 border-purple-200' },
              { icon: '🎬', title: 'Video Walkthroughs', desc: 'Watch Instagram reels and video tours before visiting', color: 'bg-pink-50 border-pink-200' },
              { icon: '🗺️', title: 'Interactive Map Search', desc: 'Find properties by exploring the Gondia map', color: 'bg-amber-50 border-amber-200' },
              { icon: '📅', title: 'Site Visit Booking', desc: 'Book site visits directly from the property page', color: 'bg-teal-50 border-teal-200' },
              { icon: '🤖', title: 'AI Description', desc: 'AI-generated property descriptions for better listings', color: 'bg-indigo-50 border-indigo-200' },
              { icon: '💰', title: 'EMI Calculator', desc: 'Calculate monthly EMI and plan your budget', color: 'bg-orange-50 border-orange-200' },
            ].map((feature) => (
              <div key={feature.title} className={`p-5 rounded-xl border ${feature.color} card-hover`}>
                <span className="text-3xl mb-3 block">{feature.icon}</span>
                <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EMI CALCULATOR QUICK ===== */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-8 md:p-12 bg-gradient-to-br from-primary-500 to-primary-700 text-white flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Poppins' }}>
                  💰 EMI Calculator
                </h2>
                <p className="text-blue-200 mb-6">
                  Plan your home purchase with our easy EMI calculator. Know your monthly payments before you buy.
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">✓</span>
                    Calculate monthly EMI instantly
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">✓</span>
                    Compare different loan options
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">✓</span>
                    Check loan eligibility
                  </div>
                </div>
                <Link
                  to="/emi-calculator"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gold-gradient text-white font-semibold hover:opacity-90 transition-all w-fit"
                >
                  Calculate EMI <ArrowRight size={18} />
                </Link>
              </div>
              <div className="p-8 md:p-12 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🏦</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Quick EMI Estimate</h3>
                  <p className="text-gray-500 text-sm mb-4">For a ₹35 Lakh property</p>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary-500">₹25K</div>
                      <div className="text-xs text-gray-500">10 Years</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary-500">₹20K</div>
                      <div className="text-xs text-gray-500">15 Years</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary-500">₹17K</div>
                      <div className="text-xs text-gray-500">20 Years</div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-3">*At 8.5% interest rate with 20% down payment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Sell CTA */}
            <div className="bg-gradient-to-br from-accent-400 to-accent-600 rounded-2xl p-8 md:p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
              <div className="relative">
                <span className="text-4xl mb-4 block">🏷️</span>
                <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Poppins' }}>Sell Your Property</h3>
                <p className="text-amber-100 mb-6">List your property for free and get instant inquiries via WhatsApp. Reach 1000+ buyers in Gondia.</p>
                <Link
                  to="/sell"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-accent-600 font-bold hover:bg-amber-50 transition-all shadow-md"
                >
                  List Property Free <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-2xl p-8 md:p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
              <div className="relative">
                <span className="text-4xl mb-4 block">💬</span>
                <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Poppins' }}>Talk to JSR Team</h3>
                <p className="text-green-100 mb-6">Get personalized property recommendations. Our experts will help you find the perfect property in Gondia.</p>
                <a
                  href="https://wa.me/919876543213?text=Hi%20JSR%20Team%2C%20I%20am%20looking%20for%20a%20property%20in%20Gondia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-green-600 font-bold hover:bg-green-50 transition-all shadow-md"
                >
                  <Phone size={18} /> WhatsApp Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRICING / REVENUE MODEL ===== */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
              Simple Pricing
            </h2>
            <p className="text-gray-500">Start free, upgrade when you need more</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Free', price: '₹0', period: 'Forever', features: ['5 Property Listings', 'WhatsApp Inquiries', 'Basic Dashboard', 'Photo Upload'], popular: false, color: 'border-gray-200' },
              { name: 'Premium Seller', price: '₹999', period: '/month', features: ['Unlimited Listings', 'Priority Support', 'AI Description', 'Lead Dashboard', 'Analytics'], popular: true, color: 'border-accent-400' },
              { name: 'Featured', price: '₹299', period: '/property', features: ['Featured Badge ⭐', 'Top Placement', 'Increased Visibility', 'Priority Inquiries'], popular: false, color: 'border-gray-200' },
              { name: 'Broker', price: '₹2,999', period: '/month', features: ['Multiple Properties', 'Lead Management', 'Team Access', 'Custom Branding', 'Priority Listing'], popular: false, color: 'border-gray-200' },
            ].map((plan) => (
              <div key={plan.name} className={`bg-white rounded-2xl p-6 shadow-md border-2 ${plan.color} relative ${plan.popular ? 'scale-105' : ''}`}>
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gold-gradient text-white text-xs font-bold">
                    Most Popular
                  </span>
                )}
                <h3 className="font-bold text-lg text-gray-900 mb-1">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-primary-500">{plan.price}</span>
                  <span className="text-gray-500 text-sm">{plan.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-green-500">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all ${
                  plan.popular
                    ? 'gold-gradient text-white hover:opacity-90 shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== INSTAGRAM REEL MODAL PLAYER ===== */}
      {activeReel && (
        <div 
          className="fixed inset-0 bg-black/85 backdrop-blur-md z-[100] flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setActiveReel(null)}
        >
          <div 
            className="relative bg-black rounded-3xl overflow-hidden shadow-2xl w-full max-w-[420px] h-[80vh] max-h-[750px] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header / Info bar */}
            <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent flex items-center justify-between text-white z-10">
              <div className="pr-4">
                <h3 className="font-bold text-sm truncate max-w-[280px]">{activeReel.title}</h3>
                <p className="text-xs text-gray-300">👁️ {activeReel.views} views</p>
              </div>
              <button
                onClick={() => setActiveReel(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Close video player"
              >
                ✕
              </button>
            </div>

            {/* Embedded Player */}
            <div className="flex-1 bg-black flex items-center justify-center pt-16">
              <iframe
                src={`${activeReel.link.split('?')[0].replace(/\/$/, '')}/embed`}
                className="w-full h-full border-0"
                scrolling="no"
                allowTransparency
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
