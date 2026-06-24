import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Upload, MapPin } from 'lucide-react';
import { saveProperty, saveLead } from '../data/mockData';
import type { Property } from '../data/mockData';

const STEPS = [
  { title: 'Property Title', icon: '📝' },
  { title: 'Property Type', icon: '🏠' },
  { title: 'Location', icon: '📍' },
  { title: 'Map Pin', icon: '🗺️' },
  { title: 'Price', icon: '💰' },
  { title: 'Upload Images', icon: '📸' },
  { title: 'Upload Video', icon: '🎬' },
  { title: 'Amenities', icon: '✨' },
  { title: 'Contact Details', icon: '📞' },
];

const PROPERTY_TYPES = {
  residential: ['House', 'Flat', 'Apartment', 'Villa'],
  land: ['Residential Plot', 'Agricultural Land', 'NA Plot'],
  commercial: ['Office', 'Shop', 'Warehouse'],
  rental: ['House', 'Shop', 'Office'],
};

const AMENITIES_LIST = [
  'Parking', 'Garden', 'Lift', 'Swimming Pool', 'Gym', 'Power Backup',
  'Security', 'CCTV', 'Water Supply', 'Bore Well', 'Modular Kitchen',
  'Children Play Area', 'Club House', 'Fire Safety', 'AC', 'Furnished',
  'Boundary Wall', 'Gated Community', 'Road Access', 'Electricity',
];

export default function SellerPage() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [generatingAI, setGeneratingAI] = useState(false);
  const [listedId, setListedId] = useState('');
  const [form, setForm] = useState({
    title: '',
    category: 'residential' as keyof typeof PROPERTY_TYPES,
    subType: '',
    location: '',
    area: '',
    mapPin: '',
    price: '',
    bhk: '',
    areaSqft: '',
    facing: '',
    images: [] as string[],
    video: '',
    amenities: [] as string[],
    ownerName: '',
    ownerPhone: '',
    ownerEmail: '',
    description: '',
  });

  const updateForm = (field: string, value: string | string[]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleAmenity = (amenity: string) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const generateAIDescription = () => {
    setGeneratingAI(true);
    setTimeout(() => {
      const facing = form.facing ? `${form.facing}-facing` : '';
      const bhkText = form.bhk ? `${form.bhk} BHK` : '';
      const type = form.subType || 'property';
      const area = form.area || 'Gondia';
      
      const descriptions = [
        `Beautiful ${facing} ${bhkText} ${type.toLowerCase()} located in ${area}, Gondia. This well-maintained property features ${form.amenities.slice(0, 3).join(', ').toLowerCase() || 'modern amenities'} and offers excellent connectivity to schools, hospitals, and markets. A perfect blend of comfort and convenience for your family.`,
        `Premium ${bhkText} ${type.toLowerCase()} in the prime locality of ${area}, Gondia. ${facing ? `${facing} facing with` : 'With'} natural ventilation and ${form.amenities.length > 0 ? form.amenities.slice(0, 2).join(', ').toLowerCase() : 'excellent amenities'}, this property is an ideal investment opportunity. Don't miss this chance!`,
        `Looking for a dream home? This ${bhkText} ${type.toLowerCase()} in ${area}, Gondia is the answer. ${facing ? `${facing}-facing` : 'Well-designed'} with ${form.amenities.length > 0 ? form.amenities.join(', ').toLowerCase() : 'all modern facilities'}. Walking distance from essential services. Book your visit today!`,
      ];
      
      const randomDesc = descriptions[Math.floor(Math.random() * descriptions.length)];
      updateForm('description', randomDesc);
      setGeneratingAI(false);
    }, 1500);
  };

  const handleSubmit = () => {
    const propertyId = 'GON' + Math.floor(Math.random() * 900 + 100);
    setListedId(propertyId);

    const priceVal = Number(form.price) || 0;
    const priceLabel = priceVal >= 10000000 
      ? `₹${(priceVal / 10000000).toFixed(2)} Cr` 
      : priceVal >= 100000 
      ? `₹${(priceVal / 100000).toFixed(2)} L` 
      : `₹${priceVal.toLocaleString()}`;

    const newProperty: Property = {
      id: propertyId,
      title: form.title || 'New Property Listed',
      type: form.subType.toLowerCase() || 'house',
      category: form.category as 'residential' | 'land' | 'commercial' | 'rental',
      subCategory: form.subType || 'House',
      location: form.location || form.area || 'Gondia',
      area: form.area || 'Gondia City',
      price: priceVal,
      priceLabel: priceLabel,
      bhk: form.bhk ? Number(form.bhk) : undefined,
      areaSqft: Number(form.areaSqft) || 1000,
      facing: form.facing || undefined,
      amenities: form.amenities.length > 0 ? form.amenities : ['Parking', 'Water Supply'],
      images: form.images.length > 0 ? form.images : ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800'],
      description: form.description || 'No description provided.',
      ownerName: form.ownerName || 'JSR Owner',
      ownerPhone: form.ownerPhone || '919876543213',
      featured: false,
      hotDeal: false,
      newlyAdded: true,
      lat: 21.45 + (Math.random() - 0.5) * 0.05,
      lng: 80.20 + (Math.random() - 0.5) * 0.05,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'available',
      views: 1,
      leads: 0
    };

    saveProperty(newProperty);

    // Create a new lead for this listing
    const newLead = {
      id: 'L' + Math.floor(Math.random() * 90000 + 10000),
      propertyId: propertyId,
      propertyName: newProperty.title,
      name: form.ownerName || 'Owner Listing',
      phone: form.ownerPhone || '919876543213',
      type: 'closed' as const,
      date: new Date().toISOString().split('T')[0],
      message: `Listed new property: ${newProperty.title} (ID: ${propertyId})`,
      status: 'new' as const
    };
    saveLead(newLead);

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 max-w-md w-full text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>Property Listed! 🎉</h2>
          <p className="text-gray-500 mb-4">
            Your property has been submitted for review. Our team will verify and publish it within 24 hours.
          </p>
          <div className="bg-primary-50 rounded-xl p-4 mb-6">
            <p className="text-sm text-primary-600 font-medium">Your Property ID</p>
            <p className="text-3xl font-bold text-primary-500">{listedId}</p>
          </div>
          <p className="text-xs text-gray-400 mb-6">Save this ID for future reference</p>
          <button
            onClick={() => { setSubmitted(false); setStep(0); setForm({ title: '', category: 'residential', subType: '', location: '', area: '', mapPin: '', price: '', bhk: '', areaSqft: '', facing: '', images: [], video: '', amenities: [], ownerName: '', ownerPhone: '', ownerEmail: '', description: '' }); }}
            className="w-full py-3 rounded-xl gold-gradient text-white font-bold"
          >
            List Another Property
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="hero-gradient py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Poppins' }}>
            🏷️ List Your Property
          </h1>
          <p className="text-blue-200">Sell or rent your property - it's free for first 5 listings!</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Step Progress */}
        <div className="bg-white rounded-2xl shadow-md p-4 mb-6">
          <div className="flex items-center justify-between overflow-x-auto gap-1">
            {STEPS.map((s, i) => (
              <div key={i} className="flex items-center shrink-0">
                <button
                  onClick={() => i <= step && setStep(i)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    i === step
                      ? 'bg-primary-500 text-white shadow-md'
                      : i < step
                      ? 'bg-green-100 text-green-600'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {i < step ? <Check size={12} /> : <span>{s.icon}</span>}
                  <span className="hidden md:inline">{s.title}</span>
                </button>
                {i < STEPS.length - 1 && <ArrowRight size={12} className="text-gray-300 mx-1 shrink-0" />}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl shadow-md p-6 md:p-8">
          {/* Step 0: Property Title */}
          {step === 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">📝 Property Title</h2>
              <p className="text-gray-500 text-sm mb-6">Give your property an attractive title</p>
              <input
                type="text"
                value={form.title}
                onChange={(e) => updateForm('title', e.target.value)}
                placeholder="e.g., 2 BHK House Near Railway Station"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-lg outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
              <div className="mt-4 space-y-2">
                <p className="text-xs text-gray-400 font-medium">SUGGESTED TITLES:</p>
                {[
                  '2 BHK House Near Railway Station',
                  '3 BHK Flat in Ganesh Nagar',
                  'Premium Plot in Fulchur',
                  'Commercial Shop on Main Road',
                  'Farm House near Gondia',
                ].map((t) => (
                  <button
                    key={t}
                    onClick={() => updateForm('title', t)}
                    className="block w-full text-left px-4 py-2.5 rounded-lg bg-gray-50 text-sm text-gray-600 hover:bg-primary-50 hover:text-primary-500 transition-colors"
                  >
                    💡 {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Property Type */}
          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">🏠 Property Type</h2>
              <p className="text-gray-500 text-sm mb-6">Select the category and type</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                {(['residential', 'land', 'commercial', 'rental'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { updateForm('category', cat); updateForm('subType', ''); }}
                    className={`p-4 rounded-xl border-2 text-center transition-all ${
                      form.category === cat
                        ? 'border-primary-500 bg-primary-50 text-primary-600'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-2xl block mb-1">{cat === 'residential' ? '🏡' : cat === 'land' ? '🏞️' : cat === 'commercial' ? '🏢' : '🔑'}</span>
                    <span className="text-sm font-medium capitalize">{cat}</span>
                  </button>
                ))}
              </div>

              {form.category && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {PROPERTY_TYPES[form.category].map((type) => (
                    <button
                      key={type}
                      onClick={() => updateForm('subType', type)}
                      className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                        form.subType === type
                          ? 'border-accent-500 bg-accent-50 text-accent-600'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              )}

              {/* BHK Selection for residential */}
              {(form.category === 'residential' || form.category === 'rental') && form.subType && (
                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">BHK</label>
                  <div className="flex gap-2">
                    {['1', '2', '3', '4', '5'].map((b) => (
                      <button
                        key={b}
                        onClick={() => updateForm('bhk', b)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium ${
                          form.bhk === b ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {b} BHK
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Location */}
          {step === 2 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">📍 Location</h2>
              <p className="text-gray-500 text-sm mb-6">Where is your property located?</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Area / Locality</label>
                  <select
                    value={form.area}
                    onChange={(e) => updateForm('area', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Select Area</option>
                    {['Gondia City', 'Rail Toli', 'Ganesh Nagar', 'Ram Nagar', 'Fulchur', 'Karanja', 'Tirora', 'Tumsar Road', 'Katangi Road', 'Arjuni', 'Goregaon'].map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Address</label>
                  <textarea
                    value={form.location}
                    onChange={(e) => updateForm('location', e.target.value)}
                    placeholder="Enter complete address with landmarks"
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Area (sq ft)</label>
                    <input
                      type="number"
                      value={form.areaSqft}
                      onChange={(e) => updateForm('areaSqft', e.target.value)}
                      placeholder="e.g., 1200"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Facing</label>
                    <select
                      value={form.facing}
                      onChange={(e) => updateForm('facing', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="">Select</option>
                      {['East', 'West', 'North', 'South', 'North-East', 'South-East', 'North-West', 'South-West'].map((f) => (
                        <option key={f} value={f}>{f}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Map Pin */}
          {step === 3 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">🗺️ Google Map Pin</h2>
              <p className="text-gray-500 text-sm mb-6">Pin your property location on the map</p>
              
              <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-xl h-64 flex items-center justify-center mb-4 relative">
                <div className="text-center">
                  <MapPin size={48} className="text-red-400 mx-auto mb-2" />
                  <p className="text-gray-600 font-medium">Click to pin your property</p>
                  <p className="text-sm text-gray-400">Map integration preview</p>
                </div>
              </div>
              <input
                type="text"
                value={form.mapPin}
                onChange={(e) => updateForm('mapPin', e.target.value)}
                placeholder="Or paste Google Maps link here"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          )}

          {/* Step 4: Price */}
          {step === 4 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">💰 Price</h2>
              <p className="text-gray-500 text-sm mb-6">Set your property price</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Expected Price (₹)</label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => updateForm('price', e.target.value)}
                    placeholder="e.g., 3500000"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary-500 text-lg"
                  />
                </div>
                {form.price && (
                  <div className="bg-primary-50 rounded-xl p-4 text-center">
                    <p className="text-sm text-primary-400 mb-1">Your price will show as</p>
                    <p className="text-2xl font-bold text-primary-500">
                      ₹{Number(form.price) >= 10000000 
                        ? `${(Number(form.price) / 10000000).toFixed(1)} Cr` 
                        : Number(form.price) >= 100000 
                        ? `${(Number(form.price) / 100000).toFixed(1)} L` 
                        : Number(form.price).toLocaleString()}
                    </p>
                  </div>
                )}
                <div className="bg-amber-50 rounded-xl p-4">
                  <p className="text-sm text-amber-700">💡 <strong>Tip:</strong> Properties priced competitively get 3x more inquiries</p>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Upload Images */}
          {step === 5 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">📸 Upload Images</h2>
              <p className="text-gray-500 text-sm mb-6">Add photos to attract buyers</p>
              
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary-400 transition-colors cursor-pointer">
                <Upload size={40} className="text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600 font-medium mb-1">Drag & drop images here</p>
                <p className="text-sm text-gray-400">or click to browse</p>
                <p className="text-xs text-gray-400 mt-2">Supports: JPG, PNG • Max 5MB each • Up to 10 images</p>
              </div>

              <div className="mt-4 bg-blue-50 rounded-xl p-4">
                <p className="text-sm text-blue-700">📸 <strong>Pro Tip:</strong> Listings with 5+ photos get 70% more views. Include exterior, interior, and locality photos.</p>
              </div>
            </div>
          )}

          {/* Step 6: Upload Video */}
          {step === 6 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">🎬 Upload Video</h2>
              <p className="text-gray-500 text-sm mb-6">Add a video walkthrough</p>
              
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary-400 transition-colors cursor-pointer mb-4">
                <Upload size={40} className="text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600 font-medium mb-1">Upload property video</p>
                <p className="text-sm text-gray-400">or paste YouTube/Instagram link</p>
                <p className="text-xs text-gray-400 mt-2">Max 50MB • MP4, MOV</p>
              </div>

              <input
                type="text"
                value={form.video}
                onChange={(e) => updateForm('video', e.target.value)}
                placeholder="Paste YouTube or Instagram Reel link"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary-500"
              />

              <div className="mt-4 bg-pink-50 rounded-xl p-4">
                <p className="text-sm text-pink-700">🎬 <strong>Reel → Property:</strong> Upload your Instagram reel and we'll auto-create a property listing from it!</p>
              </div>
            </div>
          )}

          {/* Step 7: Amenities */}
          {step === 7 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">✨ Amenities</h2>
              <p className="text-gray-500 text-sm mb-6">Select available amenities</p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {AMENITIES_LIST.map((amenity) => (
                  <button
                    key={amenity}
                    onClick={() => toggleAmenity(amenity)}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      form.amenities.includes(amenity)
                        ? 'bg-primary-500 text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {form.amenities.includes(amenity) ? '✓ ' : ''}{amenity}
                  </button>
                ))}
              </div>

              {/* AI Description Generator */}
              <div className="mt-6 border-t border-gray-100 pt-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <Sparkles size={18} className="text-accent-500" /> AI Description Generator
                  </h3>
                  <button
                    onClick={generateAIDescription}
                    disabled={generatingAI}
                    className="px-4 py-2 rounded-lg gold-gradient text-white text-sm font-semibold disabled:opacity-50"
                  >
                    {generatingAI ? '✨ Generating...' : '🤖 Generate'}
                  </button>
                </div>
                <textarea
                  value={form.description}
                  onChange={(e) => updateForm('description', e.target.value)}
                  placeholder="Click 'Generate' to create an AI-powered description, or write your own..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary-500 resize-none text-sm"
                />
              </div>
            </div>
          )}

          {/* Step 8: Contact Details */}
          {step === 8 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">📞 Contact Details</h2>
              <p className="text-gray-500 text-sm mb-6">How can interested buyers reach you?</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    value={form.ownerName}
                    onChange={(e) => updateForm('ownerName', e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number</label>
                  <input
                    type="tel"
                    value={form.ownerPhone}
                    onChange={(e) => updateForm('ownerPhone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <p className="text-xs text-gray-400 mt-1">This will be shown on the property page for WhatsApp inquiry</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email (Optional)</label>
                  <input
                    type="email"
                    value={form.ownerEmail}
                    onChange={(e) => updateForm('ownerEmail', e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              {/* Summary */}
              <div className="mt-6 bg-gray-50 rounded-xl p-4">
                <h4 className="font-semibold text-gray-700 mb-3">📋 Listing Summary</h4>
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between"><span className="text-gray-500">Title</span><span className="font-medium">{form.title || '—'}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Type</span><span className="font-medium">{form.subType || '—'}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Location</span><span className="font-medium">{form.area || '—'}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Price</span><span className="font-medium">{form.price ? `₹${Number(form.price).toLocaleString()}` : '—'}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Amenities</span><span className="font-medium">{form.amenities.length} selected</span></div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gray-100 text-gray-600 font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
            >
              <ArrowLeft size={16} /> Back
            </button>
            {step < STEPS.length - 1 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl gold-gradient text-white font-semibold hover:opacity-90 transition-all"
              >
                Next <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex items-center gap-1.5 px-8 py-3 rounded-xl bg-green-500 text-white font-bold text-lg hover:bg-green-600 transition-all shadow-lg"
              >
                🚀 Publish Property
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
