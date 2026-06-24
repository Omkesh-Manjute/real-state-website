import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Grid3X3, List, X, MapPin, Building2 } from 'lucide-react';
import { getStoredProperties, AREAS } from '../data/mockData';
import PropertyCard from '../components/PropertyCard';

const BHK_OPTIONS = [1, 2, 3, 4, 5];
const CATEGORY_OPTIONS = ['all', 'residential', 'land', 'commercial', 'rental'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'area-high', label: 'Largest Area' },
];

export default function PropertyListPage() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [selectedArea, setSelectedArea] = useState(searchParams.get('area') || '');
  const [bhk, setBhk] = useState<number | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000000]);
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [compareList, setCompareList] = useState<string[]>([]);

  const properties = useMemo(() => getStoredProperties(), []);

  const filteredProperties = useMemo(() => {
    let result = [...properties];

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.area.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (category !== 'all') {
      result = result.filter((p) => p.category === category);
    }

    // Area filter
    if (selectedArea) {
      result = result.filter((p) => p.area === selectedArea);
    }

    // BHK filter
    if (bhk) {
      result = result.filter((p) => p.bhk === bhk);
    }

    // Price filter
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Special filters from URL
    if (searchParams.get('featured') === 'true') {
      result = result.filter((p) => p.featured);
    }
    if (searchParams.get('hotDeal') === 'true') {
      result = result.filter((p) => p.hotDeal);
    }
    if (searchParams.get('new') === 'true') {
      result = result.filter((p) => p.newlyAdded);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'area-high':
        result.sort((a, b) => b.areaSqft - a.areaSqft);
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return result;
  }, [searchQuery, category, selectedArea, bhk, priceRange, sortBy, searchParams]);

  const handleCompareSelect = (id: string) => {
    setCompareList((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setCategory('all');
    setSelectedArea('');
    setBhk(null);
    setPriceRange([0, 100000000]);
    setSortBy('newest');
  };

  const formatPrice = (val: number) => {
    if (val >= 10000000) return `₹${val / 10000000} Cr`;
    if (val >= 100000) return `₹${val / 100000} L`;
    return `₹${val.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="hero-gradient py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Poppins' }}>
            🔍 Find Your Perfect Property
          </h1>
          {/* Search Bar */}
          <div className="flex items-center bg-white rounded-xl shadow-lg overflow-hidden max-w-2xl">
            <div className="flex-1 flex items-center px-4">
              <Search size={20} className="text-gray-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by area, type, or Property ID..."
                className="w-full px-3 py-3 text-gray-800 outline-none"
              />
            </div>
            <button className="m-1.5 px-5 py-2.5 rounded-lg gold-gradient text-white font-semibold text-sm">
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <div className={`lg:w-72 shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-2xl shadow-md p-5 sticky top-20">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <SlidersHorizontal size={18} /> Filters
                </h3>
                <button onClick={clearFilters} className="text-xs text-red-500 hover:text-red-600 font-medium">
                  Clear All
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-5">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORY_OPTIONS.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                        category === cat
                          ? 'bg-primary-500 text-white shadow-md'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {cat === 'all' ? '🏠 All' : cat === 'residential' ? '🏡 Residential' : cat === 'land' ? '🏞️ Land' : cat === 'commercial' ? '🏢 Commercial' : '🔑 Rental'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Area Filter */}
              <div className="mb-5">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <MapPin size={14} className="inline" /> Area
                </label>
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                >
                  <option value="">All Areas</option>
                  {AREAS.map((area) => (
                    <option key={area.name} value={area.name}>{area.emoji} {area.name}</option>
                  ))}
                </select>
              </div>

              {/* BHK Filter */}
              <div className="mb-5">
                <label className="block text-sm font-semibold text-gray-700 mb-2">BHK</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setBhk(null)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                      bhk === null ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    All
                  </button>
                  {BHK_OPTIONS.map((b) => (
                    <button
                      key={b}
                      onClick={() => setBhk(b)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                        bhk === b ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {b} BHK
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-5">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Price Range</label>
                <div className="space-y-2">
                  <input
                    type="range"
                    min={0}
                    max={100000000}
                    step={500000}
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="w-full accent-primary-500"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{formatPrice(priceRange[0])}</span>
                    <span>{formatPrice(priceRange[1])}</span>
                  </div>
                </div>
              </div>

              {/* Compare Link */}
              {compareList.length > 1 && (
                <div className="mt-4 p-3 rounded-lg bg-accent-50 border border-accent-200">
                  <p className="text-sm font-medium text-accent-700 mb-2">{compareList.length} properties selected</p>
                  <a
                    href={`/compare?ids=${compareList.join(',')}`}
                    className="block text-center py-2 rounded-lg gold-gradient text-white text-sm font-semibold"
                  >
                    Compare Now
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Property Listings */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white shadow-sm text-sm font-medium text-gray-700"
                >
                  <SlidersHorizontal size={16} /> Filters
                </button>
                <span className="text-sm text-gray-500">
                  {filteredProperties.length} properties found
                </span>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-primary-500 text-white' : 'bg-white text-gray-500'}`}
                >
                  <Grid3X3 size={18} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-primary-500 text-white' : 'bg-white text-gray-500'}`}
                >
                  <List size={18} />
                </button>
              </div>
            </div>

            {/* Active Filters */}
            {(category !== 'all' || selectedArea || bhk || searchQuery) && (
              <div className="flex flex-wrap gap-2 mb-4">
                {searchQuery && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-medium">
                    Search: {searchQuery}
                    <button onClick={() => setSearchQuery('')}><X size={12} /></button>
                  </span>
                )}
                {category !== 'all' && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-medium">
                    {category}
                    <button onClick={() => setCategory('all')}><X size={12} /></button>
                  </span>
                )}
                {selectedArea && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-medium">
                    {selectedArea}
                    <button onClick={() => setSelectedArea('')}><X size={12} /></button>
                  </span>
                )}
                {bhk && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-medium">
                    {bhk} BHK
                    <button onClick={() => setBhk(null)}><X size={12} /></button>
                  </span>
                )}
              </div>
            )}

            {/* Properties Grid */}
            {filteredProperties.length > 0 ? (
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5' : 'space-y-4'}>
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    showCompare
                    onSelectCompare={handleCompareSelect}
                    isCompareSelected={compareList.includes(property.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Building2 size={48} className="text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-1">No properties found</h3>
                <p className="text-gray-400 text-sm">Try adjusting your filters or search terms</p>
                <button
                  onClick={clearFilters}
                  className="mt-4 px-5 py-2 rounded-lg gold-gradient text-white text-sm font-semibold"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
