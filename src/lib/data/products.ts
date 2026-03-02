// src/lib/data/products.ts

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  images?: string[];
  inStock: boolean;
  stockCount: number;
  sku: string;
  batchCount: number;
  description: string;
  shortDescription: string;
  specifications: { label: string; value: string }[];
  usage: string;
  tags: string[];
  isFeatured: boolean;
  status: 'active' | 'inactive' | 'low_stock';
}

export const products: Product[] = [
  {
    id: 'p001',
    name: 'Omron HEM-7142T1 BP Monitor',
    slug: 'omron-hem-7142t1-bp-monitor',
    category: 'Health Devices',
    categorySlug: 'health-devices',
    price: 2499,
    originalPrice: 3200,
    rating: 4.7,
    reviewCount: 348,
    image: 'https://placehold.co/400x400/EBF4FF/2F80ED?text=BP+Monitor',
    images: [],
    inStock: true,
    stockCount: 42,
    sku: 'OMR-HEM-7142',
    batchCount: 3,
    description: 'The Omron HEM-7142T1 is a clinically validated upper arm blood pressure monitor that provides accurate readings in under 30 seconds. Features IntelliSense technology for automatic inflation.',
    shortDescription: 'Clinically validated upper arm BP monitor with IntelliSense technology.',
    specifications: [
      { label: 'Measurement Method', value: 'Oscillometric' },
      { label: 'Cuff Size', value: '22–32 cm (Standard Adult)' },
      { label: 'Memory', value: '60 readings x 2 users' },
      { label: 'Power', value: '4 AA batteries / AC adapter' },
      { label: 'Warranty', value: '3 years' },
    ],
    usage: 'Sit quietly for 5 minutes before measuring. Wrap the cuff around your upper arm, press START. Review systolic, diastolic, and pulse readings on the display.',
    tags: ['bp monitor', 'blood pressure', 'omron', 'health device'],
    isFeatured: true,
    status: 'active',
  },
  {
    id: 'p002',
    name: 'Dr. Morepen Glucometer BG-03',
    slug: 'glucometer-bg-03',
    category: 'Health Devices',
    categorySlug: 'health-devices',
    price: 699,
    originalPrice: 950,
    rating: 4.4,
    reviewCount: 215,
    image: 'https://placehold.co/400x400/F0FFF4/27AE60?text=Glucometer',
    inStock: true,
    stockCount: 78,
    sku: 'DRM-BG03',
    batchCount: 2,
    description: 'Compact, accurate glucometer for daily blood sugar monitoring. Compatible with BG-03 strips. Results in 5 seconds.',
    shortDescription: 'Fast and accurate blood sugar monitoring in 5 seconds.',
    specifications: [
      { label: 'Result Time', value: '5 seconds' },
      { label: 'Memory', value: '300 readings with time & date' },
      { label: 'Sample Volume', value: '0.5 µL' },
      { label: 'Battery', value: 'CR2032 lithium' },
    ],
    usage: 'Insert test strip, prick fingertip, touch sample to strip. Read result in 5 seconds.',
    tags: ['glucometer', 'diabetes', 'blood sugar'],
    isFeatured: true,
    status: 'active',
  },
  {
    id: 'p003',
    name: 'Himalaya LiverCare Tablets',
    slug: 'himalaya-livercare',
    category: 'Supplements',
    categorySlug: 'supplements',
    price: 185,
    originalPrice: 220,
    rating: 4.6,
    reviewCount: 891,
    image: 'https://placehold.co/400x400/FFF8E1/F2994A?text=LiverCare',
    inStock: true,
    stockCount: 320,
    sku: 'HIM-LC-100',
    batchCount: 5,
    description: 'Himalaya LiverCare is a proprietary Ayurvedic formulation that supports healthy liver function and promotes liver cell regeneration with the goodness of Caper Bush and Chicory.',
    shortDescription: 'Ayurvedic liver support with Caper Bush & Chicory.',
    specifications: [
      { label: 'Tablets per Pack', value: '100' },
      { label: 'Dosage', value: '1–2 tablets twice daily' },
      { label: 'Key Ingredients', value: 'Caper Bush, Chicory, Arjuna' },
      { label: 'Form', value: 'Tablet' },
    ],
    usage: 'Take 1–2 tablets twice daily after meals or as directed by physician.',
    tags: ['liver', 'supplement', 'ayurvedic', 'himalaya'],
    isFeatured: true,
    status: 'active',
  },
  {
    id: 'p004',
    name: 'Neurobion Forte B-Complex',
    slug: 'neurobion-forte',
    category: 'Supplements',
    categorySlug: 'supplements',
    price: 145,
    originalPrice: 165,
    rating: 4.5,
    reviewCount: 1204,
    image: 'https://placehold.co/400x400/F3E8FF/9B51E0?text=Neurobion',
    inStock: true,
    stockCount: 500,
    sku: 'NEU-FORTE-30',
    batchCount: 6,
    description: 'Neurobion Forte is a vitamin B complex supplement that combines Vitamin B1, B6, and B12 to support nerve health and energy metabolism.',
    shortDescription: 'Vitamin B1, B6, B12 complex for nerve health.',
    specifications: [
      { label: 'Tablets per Pack', value: '30' },
      { label: 'Key Vitamins', value: 'B1 (10mg), B6 (3mg), B12 (15mcg)' },
    ],
    usage: 'Take 1 tablet daily after meals.',
    tags: ['vitamin b', 'nerve health', 'supplement'],
    isFeatured: false,
    status: 'active',
  },
  {
    id: 'p005',
    name: "Cetaphil Moisturizing Cream 250g",
    slug: 'cetaphil-moisturizing-cream',
    category: 'Skin Care',
    categorySlug: 'skin-care',
    price: 499,
    originalPrice: 620,
    rating: 4.8,
    reviewCount: 2341,
    image: 'https://placehold.co/400x400/FEF2F2/EB5757?text=Cetaphil',
    inStock: true,
    stockCount: 180,
    sku: 'CET-MC-250',
    batchCount: 4,
    description: 'Cetaphil Moisturizing Cream provides 24-hour hydration for very dry skin. Fragrance-free, non-comedogenic formula suitable for all skin types.',
    shortDescription: '24-hour hydration with fragrance-free formula.',
    specifications: [
      { label: 'Size', value: '250g' },
      { label: 'Skin Type', value: 'All types, especially dry' },
      { label: 'Fragrance', value: 'Free' },
    ],
    usage: 'Apply to affected areas as needed. Can be used on face and body.',
    tags: ['moisturizer', 'dry skin', 'cetaphil'],
    isFeatured: true,
    status: 'active',
  },
  {
    id: 'p006',
    name: 'Mamaearth Ubtan Face Wash',
    slug: 'mamaearth-ubtan-face-wash',
    category: 'Skin Care',
    categorySlug: 'skin-care',
    price: 299,
    originalPrice: 349,
    rating: 4.3,
    reviewCount: 876,
    image: 'https://placehold.co/400x400/FFF0E5/F2994A?text=Ubtan+FW',
    inStock: true,
    stockCount: 95,
    sku: 'MAM-UFW-100',
    batchCount: 3,
    description: 'Mamaearth Ubtan Facewash with turmeric and saffron brightens skin naturally while cleansing deeply. Free from harmful chemicals.',
    shortDescription: 'Turmeric & saffron face wash for brighter skin.',
    specifications: [
      { label: 'Size', value: '100ml' },
      { label: 'Key Ingredients', value: 'Turmeric, Saffron, Chickpea flour' },
    ],
    usage: 'Apply on wet face, massage gently in circular motions, rinse off.',
    tags: ['face wash', 'turmeric', 'skin brightening'],
    isFeatured: false,
    status: 'active',
  },
  {
    id: 'p007',
    name: 'D-Protin Mango 500g',
    slug: 'd-protin-mango',
    category: 'Kids Care',
    categorySlug: 'kids-care',
    price: 420,
    originalPrice: 475,
    rating: 4.2,
    reviewCount: 432,
    image: 'https://placehold.co/400x400/E8F5E9/27AE60?text=D-Protin',
    inStock: true,
    stockCount: 60,
    sku: 'DPR-MNG-500',
    batchCount: 2,
    description: 'D-Protin is a protein supplement specially formulated for growing kids. It provides 18g protein per serving and essential vitamins for healthy growth.',
    shortDescription: '18g protein per serving with essential vitamins for kids.',
    specifications: [
      { label: 'Weight', value: '500g' },
      { label: 'Protein per serving', value: '18g' },
      { label: 'Flavour', value: 'Mango' },
      { label: 'Age Group', value: '4+ years' },
    ],
    usage: 'Mix 3 scoops (30g) with 200ml milk. Serve once daily.',
    tags: ['kids protein', 'supplement', 'kids care'],
    isFeatured: true,
    status: 'active',
  },
  {
    id: 'p008',
    name: 'Vicks VapoRub 50ml',
    slug: 'vicks-vaporub',
    category: 'Kids Care',
    categorySlug: 'kids-care',
    price: 115,
    originalPrice: 130,
    rating: 4.7,
    reviewCount: 3210,
    image: 'https://placehold.co/400x400/E3F8FF/5B9CF4?text=VapoRub',
    inStock: false,
    stockCount: 0,
    sku: 'VCK-VR-50',
    batchCount: 1,
    description: 'Vicks VapoRub provides temporary relief from congestion and cough associated with colds. Classic medicated rub for kids and adults.',
    shortDescription: 'Classic medicated rub for cough and congestion relief.',
    specifications: [
      { label: 'Size', value: '50ml' },
      { label: 'Active Ingredients', value: 'Camphor, Eucalyptus Oil, Menthol' },
    ],
    usage: 'Rub on chest, throat, and upper back. Apply up to 3 times daily.',
    tags: ['vicks', 'cough', 'cold', 'kids'],
    isFeatured: false,
    status: 'low_stock',
  },
];

export const categories = [
  { name: 'Health Devices', slug: 'health-devices', icon: '🩺', description: 'BP monitors, glucometers & diagnostic tools', color: '#2F80ED', bg: '#EBF4FF', count: 28 },
  { name: 'Supplements',    slug: 'supplements',    icon: '💊', description: 'Vitamins, minerals & wellness boosters',    color: '#27AE60', bg: '#F0FFF4', count: 64 },
  { name: 'Skin Care',      slug: 'skin-care',      icon: '✨', description: 'Dermatologist-tested skin solutions',         color: '#9B51E0', bg: '#F3E8FF', count: 42 },
  { name: 'Kids Care',      slug: 'kids-care',      icon: '🧒', description: 'Nutrition & health products for children',   color: '#F2994A', bg: '#FFF8F0', count: 35 },
];

export const getFeaturedProducts = () => products.filter(p => p.isFeatured);
export const getProductBySlug = (slug: string) => products.find(p => p.slug === slug);
export const getProductsByCategory = (cat: string) => products.filter(p => p.categorySlug === cat);
