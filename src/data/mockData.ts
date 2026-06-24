export interface Property {
  id: string;
  title: string;
  type: string;
  category: 'residential' | 'land' | 'commercial' | 'rental';
  subCategory: string;
  location: string;
  area: string;
  price: number;
  priceLabel: string;
  bhk?: number;
  bathrooms?: number;
  areaSqft: number;
  facing?: string;
  amenities: string[];
  images: string[];
  description: string;
  ownerName: string;
  ownerPhone: string;
  featured: boolean;
  hotDeal: boolean;
  newlyAdded: boolean;
  lat: number;
  lng: number;
  createdAt: string;
  status: 'available' | 'sold' | 'pending';
  views?: number;
  leads?: number;
  video?: string;
  contactWhatsApp?: string;
}

export interface Area {
  name: string;
  propertyCount: number;
  avgPrice: string;
  emoji: string;
  description: string;
}

export interface Lead {
  id: string;
  propertyId: string;
  propertyName?: string;
  name: string;
  phone: string;
  type: 'whatsapp' | 'call' | 'site-visit' | 'closed';
  date: string;
  message: string;
  status?: 'new' | 'contacted' | 'visited' | 'closed' | 'lost';
}

export const AREAS: Area[] = [
  { name: 'Gondia City', propertyCount: 18, avgPrice: '₹45 Lakhs', emoji: '🏙️', description: 'Heart of the city with all amenities' },
  { name: 'Rail Toli', propertyCount: 12, avgPrice: '₹35 Lakhs', emoji: '🚂', description: 'Near railway station, well connected' },
  { name: 'Ganesh Nagar', propertyCount: 15, avgPrice: '₹38 Lakhs', emoji: '🙏', description: 'Peaceful residential area' },
  { name: 'Ram Nagar', propertyCount: 10, avgPrice: '₹32 Lakhs', emoji: '🏠', description: 'Affordable housing options' },
  { name: 'Fulchur', propertyCount: 8, avgPrice: '₹28 Lakhs', emoji: '🌾', description: 'Great for plots and land' },
  { name: 'Karanja', propertyCount: 9, avgPrice: '₹30 Lakhs', emoji: '🏡', description: 'Growing residential hub' },
  { name: 'Tirora', propertyCount: 7, avgPrice: '₹25 Lakhs', emoji: '🌳', description: 'Green and serene locality' },
  { name: 'Tumsar Road', propertyCount: 6, avgPrice: '₹22 Lakhs', emoji: '🛤️', description: 'Budget-friendly options' },
  { name: 'Katangi Road', propertyCount: 5, avgPrice: '₹20 Lakhs', emoji: '🛣️', description: 'Commercial and mixed-use' },
  { name: 'Arjuni', propertyCount: 4, avgPrice: '₹18 Lakhs', emoji: '🌿', description: 'Agricultural and residential' },
  { name: 'Goregaon', propertyCount: 6, avgPrice: '₹24 Lakhs', emoji: '🏘️', description: 'Developing area with potential' },
];

export const PROPERTIES: Property[] = [
  {
    id: 'GON101',
    title: '2 BHK House Near Railway Station',
    type: 'house',
    category: 'residential',
    subCategory: 'House',
    location: 'Rail Toli, Gondia',
    area: 'Rail Toli',
    price: 3500000,
    priceLabel: '₹35 Lakhs',
    bhk: 2,
    areaSqft: 1200,
    facing: 'East',
    amenities: ['Parking', 'Garden', '24x7 Water', 'Security'],
    images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800', 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'],
    description: 'Beautiful east-facing 2 BHK house located in Rail Toli, Gondia. Near railway station with excellent connectivity. Spacious rooms with natural ventilation, modular kitchen, and a beautiful garden. Perfect for families looking for a peaceful yet well-connected home.',
    ownerName: 'Rajesh Patil',
    ownerPhone: '919876543210',
    featured: true,
    hotDeal: false,
    newlyAdded: false,
    lat: 21.4500,
    lng: 80.2000,
    createdAt: '2024-12-15',
    status: 'available',
  },
  {
    id: 'GON102',
    title: '3 BHK Flat in Ganesh Nagar',
    type: 'flat',
    category: 'residential',
    subCategory: 'Flat',
    location: 'Ganesh Nagar, Gondia',
    area: 'Ganesh Nagar',
    price: 4200000,
    priceLabel: '₹42 Lakhs',
    bhk: 3,
    areaSqft: 1500,
    facing: 'North-East',
    amenities: ['Lift', 'Parking', 'Gym', 'Children Play Area', 'Power Backup', 'Security'],
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'],
    description: 'Premium 3 BHK flat in the heart of Ganesh Nagar, Gondia. Modern amenities including gym, children play area, and 24x7 security. Well-ventilated rooms with balcony offering scenic views. Close to schools, hospitals, and markets.',
    ownerName: 'Suresh Deshmukh',
    ownerPhone: '919876543211',
    featured: true,
    hotDeal: true,
    newlyAdded: false,
    lat: 21.4550,
    lng: 80.2050,
    createdAt: '2024-12-10',
    status: 'available',
  },
  {
    id: 'GON103',
    title: 'Residential Plot in Fulchur',
    type: 'residential-plot',
    category: 'land',
    subCategory: 'Residential Plot',
    location: 'Fulchur, Gondia',
    area: 'Fulchur',
    price: 1800000,
    priceLabel: '₹18 Lakhs',
    areaSqft: 2400,
    facing: 'East',
    amenities: ['Boundary Wall', 'Gated Community', 'Road Access', 'Water Supply'],
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800', 'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=800'],
    description: 'Prime residential plot in Fulchur, Gondia. East-facing with road access on two sides. Located in a gated community with boundary wall and water supply. Ideal for building your dream home. Clear title and all approvals in place.',
    ownerName: 'Amit Chavan',
    ownerPhone: '919876543212',
    featured: false,
    hotDeal: true,
    newlyAdded: true,
    lat: 21.4400,
    lng: 80.1900,
    createdAt: '2025-01-05',
    status: 'available',
  },
  {
    id: 'GON104',
    title: 'Commercial Shop on Main Road',
    type: 'shop',
    category: 'commercial',
    subCategory: 'Shop',
    location: 'Gondia City',
    area: 'Gondia City',
    price: 5500000,
    priceLabel: '₹55 Lakhs',
    areaSqft: 800,
    facing: 'West',
    amenities: ['Main Road Facing', 'Parking', 'Power Backup', 'Signage Space'],
    images: ['https://images.unsplash.com/photo-1604848698030-fe0311e84f76?w=800', 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800'],
    description: 'Prime commercial shop on main road in Gondia City. High footfall area perfect for retail, restaurant, or showroom. Main road facing with excellent visibility. Power backup and dedicated parking available. Great investment opportunity.',
    ownerName: 'JSR Properties',
    ownerPhone: '919876543213',
    featured: true,
    hotDeal: false,
    newlyAdded: false,
    lat: 21.4600,
    lng: 80.2100,
    createdAt: '2024-11-20',
    status: 'available',
  },
  {
    id: 'GON105',
    title: '4 BHK Villa in Karanja',
    type: 'villa',
    category: 'residential',
    subCategory: 'Villa',
    location: 'Karanja, Gondia',
    area: 'Karanja',
    price: 8500000,
    priceLabel: '₹85 Lakhs',
    bhk: 4,
    areaSqft: 3000,
    facing: 'East',
    amenities: ['Swimming Pool', 'Garden', 'Parking', 'Modular Kitchen', 'Home Theater', 'Security', 'Power Backup'],
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'],
    description: 'Luxurious 4 BHK villa in Karanja, Gondia with swimming pool, private garden, and home theater. Premium Italian marble flooring, modular kitchen, and designer bathrooms. A masterpiece of modern architecture in a peaceful setting.',
    ownerName: 'Vikram Singh',
    ownerPhone: '919876543214',
    featured: true,
    hotDeal: false,
    newlyAdded: true,
    lat: 21.4350,
    lng: 80.1850,
    createdAt: '2025-01-10',
    status: 'available',
  },
  {
    id: 'GON106',
    title: 'Agricultural Land near Tirora',
    type: 'agricultural-land',
    category: 'land',
    subCategory: 'Agricultural Land',
    location: 'Tirora, Gondia',
    area: 'Tirora',
    price: 2500000,
    priceLabel: '₹25 Lakhs',
    areaSqft: 43560,
    facing: 'East',
    amenities: ['Bore Well', 'Electricity', 'Road Access', 'Fenced'],
    images: ['https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800', 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800'],
    description: 'Fertile agricultural land near Tirora, Gondia. 1 acre with bore well, electricity, and road access. Currently cultivated with rice and soybean. Ideal for farming or long-term investment. Clear title with all documents.',
    ownerName: 'Sanjay Meshram',
    ownerPhone: '919876543215',
    featured: false,
    hotDeal: false,
    newlyAdded: false,
    lat: 21.4200,
    lng: 80.1700,
    createdAt: '2024-10-15',
    status: 'available',
  },
  {
    id: 'GON107',
    title: '1 BHK Flat for Rent in Ram Nagar',
    type: 'flat',
    category: 'rental',
    subCategory: 'Flat',
    location: 'Ram Nagar, Gondia',
    area: 'Ram Nagar',
    price: 8000,
    priceLabel: '₹8,000/month',
    bhk: 1,
    areaSqft: 650,
    facing: 'West',
    amenities: ['Parking', 'Water Supply', 'Power Backup'],
    images: ['https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800', 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800'],
    description: 'Well-maintained 1 BHK flat available for rent in Ram Nagar, Gondia. Close to market and bus stand. Suitable for bachelors or small families. 24x7 water supply and power backup available.',
    ownerName: 'Prakash Jadhav',
    ownerPhone: '919876543216',
    featured: false,
    hotDeal: false,
    newlyAdded: true,
    lat: 21.4480,
    lng: 80.1970,
    createdAt: '2025-01-12',
    status: 'available',
  },
  {
    id: 'GON108',
    title: '2 BHK Apartment in Gondia City',
    type: 'apartment',
    category: 'residential',
    subCategory: 'Apartment',
    location: 'Gondia City',
    area: 'Gondia City',
    price: 3800000,
    priceLabel: '₹38 Lakhs',
    bhk: 2,
    areaSqft: 1100,
    facing: 'South-East',
    amenities: ['Lift', 'Parking', 'Gym', 'Club House', 'Security', 'Power Backup', 'Children Play Area'],
    images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800', 'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=800'],
    description: 'Modern 2 BHK apartment in a premium gated society in Gondia City. Equipped with gym, club house, and children play area. Well-designed layout with maximum natural light and ventilation. Walking distance from school and hospital.',
    ownerName: 'JSR Properties',
    ownerPhone: '919876543213',
    featured: false,
    hotDeal: true,
    newlyAdded: false,
    lat: 21.4570,
    lng: 80.2080,
    createdAt: '2024-12-01',
    status: 'available',
  },
  {
    id: 'GON109',
    title: 'NA Plot on Katangi Road',
    type: 'na-plot',
    category: 'land',
    subCategory: 'NA Plot',
    location: 'Katangi Road, Gondia',
    area: 'Katangi Road',
    price: 2200000,
    priceLabel: '₹22 Lakhs',
    areaSqft: 3000,
    facing: 'North',
    amenities: ['Road Access', 'Electricity', 'Water Pipeline', 'Fenced'],
    images: ['https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=800', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800'],
    description: 'NA (Non-Agricultural) plot on Katangi Road, Gondia. Perfect for residential or commercial construction. Road access, electricity, and water pipeline available. Fast-developing area with excellent appreciation potential.',
    ownerName: 'Dinesh Bawankar',
    ownerPhone: '919876543217',
    featured: false,
    hotDeal: false,
    newlyAdded: true,
    lat: 21.4300,
    lng: 80.1750,
    createdAt: '2025-01-08',
    status: 'available',
  },
  {
    id: 'GON110',
    title: 'Office Space for Rent - City Center',
    type: 'office',
    category: 'rental',
    subCategory: 'Office',
    location: 'Gondia City',
    area: 'Gondia City',
    price: 15000,
    priceLabel: '₹15,000/month',
    areaSqft: 1000,
    facing: 'East',
    amenities: ['AC', 'Parking', 'Power Backup', 'Internet Ready', 'Reception Area', 'Conference Room'],
    images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=800', 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800'],
    description: 'Fully furnished office space for rent in Gondia City Center. Air-conditioned with power backup, internet connectivity, and conference room. Ideal for IT companies, consultancies, or startups. Professional environment with reception area.',
    ownerName: 'JSR Properties',
    ownerPhone: '919876543213',
    featured: true,
    hotDeal: false,
    newlyAdded: false,
    lat: 21.4580,
    lng: 80.2120,
    createdAt: '2024-11-25',
    status: 'available',
  },
  {
    id: 'GON111',
    title: '3 BHK House in Goregaon',
    type: 'house',
    category: 'residential',
    subCategory: 'House',
    location: 'Goregaon, Gondia',
    area: 'Goregaon',
    price: 3200000,
    priceLabel: '₹32 Lakhs',
    bhk: 3,
    areaSqft: 1800,
    facing: 'North-East',
    amenities: ['Parking', 'Garden', 'Bore Well', 'Modular Kitchen'],
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800'],
    description: 'Spacious 3 BHK house in Goregaon, Gondia with a beautiful garden and bore well. Modular kitchen with modern fittings. Peaceful neighborhood with easy access to highway. Ideal for families seeking a comfortable lifestyle.',
    ownerName: 'Manoj Tiwari',
    ownerPhone: '919876543218',
    featured: false,
    hotDeal: true,
    newlyAdded: false,
    lat: 21.4100,
    lng: 80.1600,
    createdAt: '2024-12-20',
    status: 'available',
  },
  {
    id: 'GON112',
    title: 'Shop for Rent in Gondia Market',
    type: 'shop',
    category: 'rental',
    subCategory: 'Shop',
    location: 'Gondia City',
    area: 'Gondia City',
    price: 12000,
    priceLabel: '₹12,000/month',
    areaSqft: 500,
    facing: 'East',
    amenities: ['Main Road Facing', 'Power Backup', 'Storage Room', 'Water Supply'],
    images: ['https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800', 'https://images.unsplash.com/photo-1604848698030-fe0311e84f76?w=800'],
    description: 'Well-located shop for rent in Gondia Market area. High footfall with main road facing. Suitable for garments, electronics, grocery, or any retail business. Storage room available at the back. Immediate possession.',
    ownerName: 'Kavita Raut',
    ownerPhone: '919876543219',
    featured: false,
    hotDeal: false,
    newlyAdded: true,
    lat: 21.4590,
    lng: 80.2090,
    createdAt: '2025-01-14',
    status: 'available',
  },
  {
    id: 'GON113',
    title: '2 BHK House in Arjuni',
    type: 'house',
    category: 'residential',
    subCategory: 'House',
    location: 'Arjuni, Gondia',
    area: 'Arjuni',
    price: 2500000,
    priceLabel: '₹25 Lakhs',
    bhk: 2,
    areaSqft: 1000,
    facing: 'East',
    amenities: ['Parking', 'Garden', 'Bore Well'],
    images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800', 'https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?w=800'],
    description: 'Affordable 2 BHK house in Arjuni, Gondia. East-facing with private garden and bore well. Well-connected to main road. Budget-friendly option for first-time home buyers. Peaceful and green surroundings.',
    ownerName: 'Ravi Khandare',
    ownerPhone: '919876543220',
    featured: false,
    hotDeal: false,
    newlyAdded: false,
    lat: 21.4150,
    lng: 80.1650,
    createdAt: '2024-11-10',
    status: 'available',
  },
  {
    id: 'GON114',
    title: 'Warehouse near Tumsar Road',
    type: 'warehouse',
    category: 'commercial',
    subCategory: 'Warehouse',
    location: 'Tumsar Road, Gondia',
    area: 'Tumsar Road',
    price: 4500000,
    priceLabel: '₹45 Lakhs',
    areaSqft: 5000,
    facing: 'North',
    amenities: ['Loading Dock', 'Parking', 'Power Backup', 'Security', 'CCTV', 'Fire Safety'],
    images: ['https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800', 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800'],
    description: 'Large warehouse near Tumsar Road, Gondia. 5000 sq ft with loading dock, power backup, and CCTV security. Ideal for storage, manufacturing, or logistics. Easy access for heavy vehicles. Fire safety equipment installed.',
    ownerName: 'JSR Properties',
    ownerPhone: '919876543213',
    featured: false,
    hotDeal: false,
    newlyAdded: false,
    lat: 21.4250,
    lng: 80.1800,
    createdAt: '2024-10-25',
    status: 'available',
  },
  {
    id: 'GON115',
    title: 'Premium Plot in Ganesh Nagar',
    type: 'residential-plot',
    category: 'land',
    subCategory: 'Residential Plot',
    location: 'Ganesh Nagar, Gondia',
    area: 'Ganesh Nagar',
    price: 2800000,
    priceLabel: '₹28 Lakhs',
    areaSqft: 2000,
    facing: 'East',
    amenities: ['Gated Community', 'Road Access', 'Water Supply', 'Electricity', 'Park Nearby'],
    images: ['https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=800', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800'],
    description: 'Premium residential plot in the sought-after Ganesh Nagar, Gondia. East-facing in a gated community with all basic amenities. Park and temple nearby. Excellent location with rapid development. Perfect for investment or building your home.',
    ownerName: 'Nitin Gadkari',
    ownerPhone: '919876543221',
    featured: true,
    hotDeal: false,
    newlyAdded: true,
    lat: 21.4540,
    lng: 80.2040,
    createdAt: '2025-01-16',
    status: 'available',
  },
  {
    id: 'GON116',
    title: '2 BHK Flat in Ram Nagar',
    type: 'flat',
    category: 'residential',
    subCategory: 'Flat',
    location: 'Ram Nagar, Gondia',
    area: 'Ram Nagar',
    price: 3000000,
    priceLabel: '₹30 Lakhs',
    bhk: 2,
    areaSqft: 950,
    facing: 'West',
    amenities: ['Parking', 'Lift', 'Power Backup', 'Security'],
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'],
    description: 'Well-priced 2 BHK flat in Ram Nagar, Gondia. Good ventilation with west-facing balcony. Lift and parking available. Close to market and school. Best value for money in the area.',
    ownerName: 'Swati Deshmukh',
    ownerPhone: '919876543222',
    featured: false,
    hotDeal: true,
    newlyAdded: false,
    lat: 21.4470,
    lng: 80.1960,
    createdAt: '2024-12-05',
    status: 'available',
  },
  {
    id: 'GON117',
    title: '3 BHK House for Rent - Rail Toli',
    type: 'house',
    category: 'rental',
    subCategory: 'House',
    location: 'Rail Toli, Gondia',
    area: 'Rail Toli',
    price: 18000,
    priceLabel: '₹18,000/month',
    bhk: 3,
    areaSqft: 1600,
    facing: 'North',
    amenities: ['Parking', 'Garden', 'Fully Furnished', 'AC', 'Water Heater', 'Power Backup'],
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800'],
    description: 'Fully furnished 3 BHK house for rent in Rail Toli, Gondia. Complete with AC, water heater, and modern furniture. Beautiful garden and dedicated parking. Walking distance from railway station. Perfect for families.',
    ownerName: 'Anil Pande',
    ownerPhone: '919876543223',
    featured: false,
    hotDeal: false,
    newlyAdded: false,
    lat: 21.4510,
    lng: 80.2010,
    createdAt: '2024-11-30',
    status: 'available',
  },
  {
    id: 'GON118',
    title: 'Farm House near Gondia',
    type: 'house',
    category: 'residential',
    subCategory: 'House',
    location: 'Arjuni, Gondia',
    area: 'Arjuni',
    price: 6500000,
    priceLabel: '₹65 Lakhs',
    bhk: 3,
    areaSqft: 2500,
    facing: 'East',
    amenities: ['Swimming Pool', 'Garden', 'Farm Area', 'Parking', 'Bore Well', 'Servant Quarter'],
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800', 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800'],
    description: 'Stunning farmhouse near Gondia with swimming pool and sprawling garden. 3 BHK main house with servant quarter. Large farm area with fruit trees and bore well. Perfect weekend getaway or permanent residence for nature lovers.',
    ownerName: 'JSR Properties',
    ownerPhone: '919876543213',
    featured: true,
    hotDeal: false,
    newlyAdded: true,
    lat: 21.4120,
    lng: 80.1620,
    createdAt: '2025-01-18',
    status: 'available',
  },
];

export const LEADS: Lead[] = [
  { id: 'L001', propertyId: 'GON102', name: 'Rahul Sharma', phone: '9876543210', type: 'whatsapp', date: '2025-01-18', message: 'Interested in 3 BHK Flat in Ganesh Nagar' },
  { id: 'L002', propertyId: 'GON105', name: 'Priya Patil', phone: '9876543211', type: 'call', date: '2025-01-17', message: 'Want to know more about villa in Karanja' },
  { id: 'L003', propertyId: 'GON101', name: 'Amit Kumar', phone: '9876543212', type: 'site-visit', date: '2025-01-17', message: 'Book site visit for Rail Toli house' },
  { id: 'L004', propertyId: 'GON104', name: 'Sunita Wagh', phone: '9876543213', type: 'whatsapp', date: '2025-01-16', message: 'Commercial shop inquiry' },
  { id: 'L005', propertyId: 'GON103', name: 'Deepak Joshi', phone: '9876543214', type: 'closed', date: '2025-01-15', message: 'Deal closed for Fulchur plot' },
  { id: 'L006', propertyId: 'GON108', name: 'Meena Dhote', phone: '9876543215', type: 'whatsapp', date: '2025-01-15', message: '2 BHK apartment inquiry' },
  { id: 'L007', propertyId: 'GON115', name: 'Raj Thakur', phone: '9876543216', type: 'site-visit', date: '2025-01-14', message: 'Visit Ganesh Nagar plot' },
  { id: 'L008', propertyId: 'GON110', name: 'Sanjay Patil', phone: '9876543217', type: 'call', date: '2025-01-14', message: 'Office space rent inquiry' },
  { id: 'L009', propertyId: 'GON111', name: 'Kavita Raut', phone: '9876543218', type: 'whatsapp', date: '2025-01-13', message: '3 BHK house in Goregaon' },
  { id: 'L010', propertyId: 'GON118', name: 'Vikram Singh', phone: '9876543219', type: 'closed', date: '2025-01-12', message: 'Farmhouse deal closed' },
  { id: 'L011', propertyId: 'GON116', name: 'Prashant Bawankar', phone: '9876543220', type: 'whatsapp', date: '2025-01-11', message: '2 BHK Ram Nagar flat' },
  { id: 'L012', propertyId: 'GON106', name: 'Anjali Meshram', phone: '9876543221', type: 'call', date: '2025-01-10', message: 'Agricultural land near Tirora' },
];

export const INSTAGRAM_REELS = [
  { id: 1, title: '2 BHK House Tour - Rail Toli', views: '12.5K', thumbnail: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400', description: 'Beautiful 2 BHK house walkthrough in Rail Toli, Gondia', link: 'https://www.instagram.com/reel/DZuLDcaI3jS/' },
  { id: 2, title: 'Villa Tour - Karanja Premium', views: '8.3K', thumbnail: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400', description: 'Luxurious 4 BHK villa with swimming pool tour', link: '#' },
  { id: 3, title: 'Plot Visit - Fulchur', views: '5.7K', thumbnail: 'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=400', description: 'Prime residential plot in Fulchur walkthrough', link: '#' },
  { id: 4, title: 'Farm House - Arjuni', views: '15.2K', thumbnail: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400', description: 'Dream farmhouse with swimming pool near Gondia', link: '#' },
  { id: 5, title: 'Commercial Shop Tour', views: '3.9K', thumbnail: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400', description: 'Main road commercial shop in Gondia City', link: '#' },
  { id: 6, title: '3 BHK Flat - Ganesh Nagar', views: '9.1K', thumbnail: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400', description: 'Premium 3 BHK flat with all amenities', link: '#' },
];

export const CATEGORIES = [
  { name: 'Residential', icon: '🏠', subTypes: ['House', 'Flat', 'Apartment', 'Villa'], color: 'from-blue-500 to-blue-700' },
  { name: 'Land', icon: '🏞️', subTypes: ['Residential Plot', 'Agricultural Land', 'NA Plot'], color: 'from-green-500 to-green-700' },
  { name: 'Commercial', icon: '🏢', subTypes: ['Office', 'Shop', 'Warehouse'], color: 'from-purple-500 to-purple-700' },
  { name: 'Rental', icon: '🔑', subTypes: ['House', 'Shop', 'Office'], color: 'from-orange-500 to-orange-700' },
];

export const SEARCH_SUGGESTIONS = [
  '2 BHK in Ram Nagar',
  'Plots in Fulchur',
  'Commercial Shops in Gondia',
  'Farm House near Gondia',
  '3 BHK in Ganesh Nagar',
  'Villa in Karanja',
  'Office for Rent in Gondia',
  'Agricultural Land in Tirora',
  'NA Plot on Katangi Road',
  '1 BHK for Rent in Ram Nagar',
];

export interface SiteVisit {
  id: string;
  propertyId: string;
  propertyName: string;
  customerName: string;
  customerPhone: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export const INITIAL_SITE_VISITS: SiteVisit[] = [
  { id: 'SV001', propertyId: 'GON101', propertyName: '2 BHK House Near Railway Station', customerName: 'Arun Mehta', customerPhone: '+91 9876543211', date: '2026-06-25', time: '10:00 AM', status: 'confirmed', createdAt: '2026-06-24' },
  { id: 'SV002', propertyId: 'GON105', propertyName: 'Villa with Garden in Fulchur', customerName: 'Sanjay Patil', customerPhone: '+91 9876543213', date: '2026-06-22', time: '03:00 PM', status: 'completed', createdAt: '2026-06-20' },
  { id: 'SV003', propertyId: 'GON102', propertyName: '3 BHK Flat in Ganesh Nagar', customerName: 'Deepak Joshi', customerPhone: '+91 9876543217', date: '2026-06-26', time: '11:00 AM', status: 'pending', createdAt: '2026-06-24' },
];

export function getStoredProperties(): Property[] {
  if (typeof window === 'undefined') return PROPERTIES;
  const stored = localStorage.getItem('jsr_properties');
  if (!stored) {
    localStorage.setItem('jsr_properties', JSON.stringify(PROPERTIES));
    return PROPERTIES;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return PROPERTIES;
  }
}

export function saveProperty(property: Property) {
  if (typeof window === 'undefined') return;
  const current = getStoredProperties();
  const index = current.findIndex(p => p.id === property.id);
  if (index >= 0) {
    current[index] = property;
  } else {
    current.unshift(property);
  }
  localStorage.setItem('jsr_properties', JSON.stringify(current));
}

export function getStoredLeads(): Lead[] {
  if (typeof window === 'undefined') return LEADS;
  const stored = localStorage.getItem('jsr_leads');
  if (!stored) {
    const initialLeads = LEADS.map(l => ({
      ...l,
      status: l.status || (l.type === 'closed' ? 'closed' : 'new'),
      propertyName: l.propertyName || (PROPERTIES.find(p => p.id === l.propertyId)?.title || 'Property Info')
    }));
    localStorage.setItem('jsr_leads', JSON.stringify(initialLeads));
    return initialLeads;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return LEADS;
  }
}

export function saveLead(lead: Lead) {
  if (typeof window === 'undefined') return;
  const current = getStoredLeads();
  const index = current.findIndex(l => l.id === lead.id);
  if (index >= 0) {
    current[index] = lead;
  } else {
    current.unshift(lead);
  }
  localStorage.setItem('jsr_leads', JSON.stringify(current));
}

export function getStoredSiteVisits(): SiteVisit[] {
  if (typeof window === 'undefined') return INITIAL_SITE_VISITS;
  const stored = localStorage.getItem('jsr_site_visits');
  if (!stored) {
    localStorage.setItem('jsr_site_visits', JSON.stringify(INITIAL_SITE_VISITS));
    return INITIAL_SITE_VISITS;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return INITIAL_SITE_VISITS;
  }
}

export function saveSiteVisit(visit: SiteVisit) {
  if (typeof window === 'undefined') return;
  const current = getStoredSiteVisits();
  const index = current.findIndex(v => v.id === visit.id);
  if (index >= 0) {
    current[index] = visit;
  } else {
    current.unshift(visit);
  }
  localStorage.setItem('jsr_site_visits', JSON.stringify(current));
}
