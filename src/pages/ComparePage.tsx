import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { GitCompare, Plus, X, CheckCircle } from 'lucide-react';
import { PROPERTIES } from '../data/mockData';

export default function ComparePage() {
  const [searchParams] = useSearchParams();
  const initialIds = searchParams.get('ids')?.split(',').filter(Boolean) || [];
  const [selectedIds, setSelectedIds] = useState<string[]>(initialIds.slice(0, 3));
  const [showPicker, setShowPicker] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const selectedProperties = selectedIds
    .map((id) => PROPERTIES.find((p) => p.id === id))
    .filter(Boolean) as typeof PROPERTIES;

  const availableProperties = PROPERTIES.filter(
    (p) => !selectedIds.includes(p.id) && 
    (searchQuery 
      ? p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.area.toLowerCase().includes(searchQuery.toLowerCase())
      : true
    )
  );

  const addProperty = (id: string) => {
    if (selectedIds.length < 3) {
      setSelectedIds([...selectedIds, id]);
      setShowPicker(false);
      setSearchQuery('');
    }
  };

  const removeProperty = (id: string) => {
    setSelectedIds(selectedIds.filter((i) => i !== id));
  };

  const compareFields = [
    { label: 'Property ID', key: 'id' },
    { label: 'Price', key: 'priceLabel', highlight: true },
    { label: 'Type', key: 'subCategory' },
    { label: 'Category', key: 'category' },
    { label: 'Location', key: 'location' },
    { label: 'Area', key: 'area' },
    { label: 'Size (sq ft)', key: 'areaSqft' },
    { label: 'BHK', key: 'bhk' },
    { label: 'Facing', key: 'facing' },
    { label: 'Status', key: 'status' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="hero-gradient py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Poppins' }}>
            ⚖️ Compare Properties
          </h1>
          <p className="text-blue-200">Select up to 3 properties and compare side by side</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Property Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[0, 1, 2].map((slot) => {
            const property = selectedProperties[slot];
            return (
              <div key={slot} className="bg-white rounded-2xl shadow-md overflow-hidden">
                {property ? (
                  <div className="relative">
                    <button
                      onClick={() => removeProperty(property.id)}
                      className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 shadow-lg"
                    >
                      <X size={16} />
                    </button>
                    <img src={property.images[0]} alt={property.title} className="w-full h-40 object-cover" />
                    <div className="p-4">
                      <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                        <span className="px-2 py-0.5 rounded-full bg-primary-100 text-primary-600 font-bold">{property.id}</span>
                      </div>
                      <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-1">{property.title}</h3>
                      <p className="text-sm text-primary-500 font-bold">{property.priceLabel}</p>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowPicker(true)}
                    className="w-full h-52 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl hover:border-primary-400 hover:bg-primary-50/50 transition-all"
                  >
                    <Plus size={32} className="text-gray-300 mb-2" />
                    <span className="text-sm text-gray-400 font-medium">Add Property</span>
                    <span className="text-xs text-gray-300">Select to compare</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Comparison Table */}
        {selectedProperties.length >= 2 ? (
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="text-left p-4 text-sm font-semibold text-gray-600 w-40">Feature</th>
                    {selectedProperties.map((p) => (
                      <th key={p.id} className="text-center p-4 min-w-[200px]">
                        <span className="text-xs px-2 py-0.5 rounded-full bg-primary-100 text-primary-600 font-bold">{p.id}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareFields.map((field, i) => (
                    <tr key={field.key} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                      <td className={`p-4 text-sm font-medium ${field.highlight ? 'text-primary-500' : 'text-gray-600'}`}>
                        {field.label}
                      </td>
                      {selectedProperties.map((p) => {
                        const value = (p as unknown as Record<string, unknown>)[field.key];
                        return (
                          <td key={p.id} className={`p-4 text-center text-sm ${field.highlight ? 'font-bold text-primary-500 text-lg' : 'text-gray-700'}`}>
                            {value != null ? String(value) : '—'}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  {/* Amenities Row */}
                  <tr className="bg-white">
                    <td className="p-4 text-sm font-medium text-gray-600">Amenities</td>
                    {selectedProperties.map((p) => (
                      <td key={p.id} className="p-4">
                        <div className="flex flex-wrap gap-1 justify-center">
                          {p.amenities.map((a) => (
                            <span key={a} className="px-2 py-0.5 rounded-full bg-green-50 text-green-600 text-xs flex items-center gap-0.5">
                              <CheckCircle size={10} /> {a}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                  {/* Action Row */}
                  <tr className="bg-gray-50">
                    <td className="p-4 text-sm font-medium text-gray-600">Action</td>
                    {selectedProperties.map((p) => (
                      <td key={p.id} className="p-4 text-center">
                        <div className="flex flex-col gap-2">
                          <Link
                            to={`/property/${p.id}`}
                            className="px-4 py-2 rounded-lg bg-primary-500 text-white text-xs font-semibold hover:bg-primary-600"
                          >
                            View Details
                          </Link>
                          <a
                            href={`https://wa.me/${p.ownerPhone}?text=${encodeURIComponent(`Hi, I am interested in Property ID ${p.id}`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 rounded-lg bg-whatsapp text-white text-xs font-semibold hover:bg-green-600"
                          >
                            💬 WhatsApp
                          </a>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <GitCompare size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-1">Select at least 2 properties</h3>
            <p className="text-gray-400 text-sm">Click "Add Property" above to start comparing</p>
          </div>
        )}
      </div>

      {/* Property Picker Modal */}
      {showPicker && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowPicker(false)}>
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 max-h-[80vh] overflow-hidden flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">Select Property</h3>
              <button onClick={() => setShowPicker(false)} className="p-1 rounded-lg hover:bg-gray-100">
                <X size={20} className="text-gray-400" />
              </button>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, ID, or area..."
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 mb-4 outline-none focus:ring-2 focus:ring-primary-500 text-sm"
            />
            <div className="overflow-y-auto space-y-2 flex-1">
              {availableProperties.map((p) => (
                <button
                  key={p.id}
                  onClick={() => addProperty(p.id)}
                  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-primary-50 transition-colors text-left"
                >
                  <img src={p.images[0]} alt="" className="w-16 h-12 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 line-clamp-1">{p.title}</p>
                    <p className="text-xs text-gray-500">{p.id} • {p.area} • {p.priceLabel}</p>
                  </div>
                  <Plus size={18} className="text-primary-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
