const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'db.json');

const INITIAL_DATA = {
  user: {
    name: 'Alex Morgan',
    tier: 'Smart Home Member',
    homeCity: 'Austin, TX',
    stats: { wishlist: 6, following: 2, coupons: 3, viewed: 28 },
    address: {
      recipient: 'Alex Morgan',
      phone: '(512) 555-0194',
      street: '742 Evergreen Terrace',
      city: 'Austin',
      stateZip: 'TX 78701',
      label: 'Home • Default'
    },
    paymentMethods: [
      { id: 'visa-4242', type: 'Visa ending 4242', meta: 'Saved card • Expires 08/28', selected: true },
      { id: 'apple-pay', type: 'Apple Pay', meta: 'Use the cards saved to your Apple Wallet', selected: false }
    ]
  },
  products: [
    {
      id: 'auracam-2k',
      name: 'AuraCam 2K Indoor Security Camera',
      shortName: 'AuraCam 2K',
      subtitle: '360° Pan-Tilt Indoor',
      brandId: 'aurahome-studio',
      brandName: 'AuraHome Studio',
      category: 'Smart Security',
      subCategory: 'Indoor Cams',
      price: 89.99,
      originalPrice: 119.99,
      soldPerMonth: '2.1k+ sold/mo',
      rating: 4.9,
      badge: 'Flash Sale',
      flashEnds: '1d 14h',
      inStock: 142,
      image: './assets/auracam-2k.jpg',
      compatibility: ['Apple Home', 'Alexa'],
      shipping: 'Free 2-Day Shipping',
      description: 'Crystal-clear 2K QHD pan-tilt monitoring with private shutter mode and instant motion alerts.',
      variants: [
        { id: 'matte-white-single', label: 'Matte White • Single Cam', price: 89.99 },
        { id: 'matte-white-2pack', label: 'Matte White • 2-Pack', price: 164.99 },
        { id: 'charcoal-single', label: 'Charcoal • Single', price: 94.99 }
      ],
      atAGlance: ['2K QHD pan-tilt monitoring', 'Private shutter mode', 'Works with Apple Home & Alexa']
    },
    {
      id: 'nordiclock-pro',
      name: 'NordicLock Pro Smart Deadbolt',
      shortName: 'NordicLock Pro',
      subtitle: 'Apple Home Key…',
      brandId: 'nordicnest-official',
      brandName: 'NordicNest Official',
      category: 'Smart Security',
      subCategory: 'Smart Locks',
      price: 179.00,
      originalPrice: 229.00,
      soldPerMonth: '1.2k+ sold/mo',
      rating: 4.9,
      badge: 'Top Rated',
      inStock: 68,
      image: './assets/nordiclock-pro.jpg',
      compatibility: ['Apple Home', 'Matter'],
      shipping: 'Free 2-Day Shipping',
      description: 'Smart access for your front door with Apple Home Key tap-to-unlock and backlit keypad.',
      variants: [
        { id: 'matte-black-homekey', label: 'Matte Black • Home Key', price: 179.00 },
        { id: 'brushed-steel-homekey', label: 'Brushed Steel • Home Key', price: 189.00 }
      ],
      atAGlance: ['Apple Home Key support', 'Smart deadbolt', 'Matte Black finish']
    },
    {
      id: 'veloclean-s7',
      name: 'VeloClean S7',
      shortName: 'VeloClean S7',
      subtitle: 'LiDAR Mapping & Mop',
      brandId: 'nordicnest-official',
      brandName: 'NordicNest Official',
      category: 'Cleaning',
      subCategory: 'Vacuums',
      price: 349.00,
      originalPrice: 449.00,
      soldPerMonth: '890+ sold/mo',
      rating: 4.8,
      badge: 'Top Rated',
      inStock: 34,
      image: './assets/veloclean-s7.jpg',
      compatibility: ['Apple Home', 'Alexa'],
      shipping: 'Free 2-Day Shipping',
      description: 'A cleaner home with less effort. Precision LiDAR navigation paired with sonic mopping.',
      variants: [
        { id: 'robot-vacuum-mop', label: 'Robot Vacuum & Mop', price: 349.00 },
        { id: 'robot-auto-dock', label: 'With Auto-Empty Dock', price: 429.00 }
      ],
      atAGlance: ['LiDAR mapping', 'Vacuum and mop', 'Smart-home cleaning']
    },
    {
      id: 'klimadial-sense',
      name: 'KlimaDial Sense',
      shortName: 'KlimaDial Sense',
      subtitle: 'Energy-Saving…',
      brandId: 'nordicnest-official',
      brandName: 'NordicNest Official',
      category: 'Climate',
      subCategory: 'Thermostats',
      price: 129.00,
      originalPrice: 169.00,
      soldPerMonth: '640+ sold/mo',
      rating: 4.7,
      badge: null,
      inStock: 51,
      image: './assets/klimadial-sense.jpg',
      compatibility: ['Apple Home', 'Alexa', 'Matter'],
      shipping: 'Free 2-Day Shipping',
      description: 'Take control of your home climate with adaptive scheduling and whisper-smooth aluminum dial.',
      variants: [
        { id: 'smart-thermostat', label: 'Smart Thermostat', price: 129.00 },
        { id: 'thermostat-sensor', label: 'Thermostat + Room Sensor', price: 159.00 }
      ],
      atAGlance: ['Energy-saving climate control', 'Smart thermostat', 'Check system compatibility before purchase']
    },
    {
      id: 'nordicair-pure-300',
      name: 'NordicAir Pure 300',
      shortName: 'NordicAir Pure',
      subtitle: 'True HEPA-13 Whisper',
      brandId: 'aurahome-studio',
      brandName: 'AuraHome Studio',
      category: 'Climate',
      subCategory: 'Air Purifiers',
      price: 149.00,
      originalPrice: 189.00,
      soldPerMonth: '950+ sold/mo',
      rating: 4.9,
      badge: 'Signature Series',
      inStock: 92,
      image: './assets/nordicair-pure.jpg',
      compatibility: ['Apple Home', 'Alexa'],
      shipping: 'Free 2-Day Shipping',
      description: 'Fresh air, made effortless. 360° True HEPA-13 filtration in a whisper-quiet Scandinavian cylinder.',
      variants: [
        { id: 'warm-white-hepa13', label: 'Warm White • HEPA-13', price: 149.00 },
        { id: 'warm-white-filter-bundle', label: 'Warm White + Extra Filter', price: 179.00 }
      ],
      atAGlance: ['True HEPA-13 filtration', 'Whisper-quiet air care', 'Warm White finish']
    },
    {
      id: 'lumaglow-lamp',
      name: 'LumaGlow Oak Smart Lamp',
      shortName: 'LumaGlow Lamp',
      subtitle: 'Matter Tunable White',
      brandId: 'aurahome-studio',
      brandName: 'AuraHome Studio',
      category: 'Lighting',
      subCategory: 'Table Lamps',
      price: 64.00,
      originalPrice: 84.00,
      soldPerMonth: '1.5k+ sold/mo',
      rating: 4.8,
      badge: 'Flash Sale',
      inStock: 118,
      image: './assets/lumaglow-lamp.jpg',
      compatibility: ['Apple Home', 'Alexa', 'Matter'],
      shipping: 'Free 2-Day Shipping',
      description: 'Set the mood for every moment with FSC-certified light oak and Matter-native tunable white LED.',
      variants: [
        { id: 'light-oak-tunable', label: 'Light Oak • Tunable White', price: 64.00 },
        { id: 'smoked-oak-tunable', label: 'Smoked Oak • Tunable White', price: 69.00 }
      ],
      atAGlance: ['Matter-compatible lighting', 'Tunable white light', 'Light Oak finish']
    }
  ],
  brands: [
    {
      id: 'aurahome-studio',
      name: 'AuraHome Studio',
      badge: 'Official',
      followers: '48.2k',
      rating: 4.9,
      following: true,
      tagline: 'Cameras, air care and smart lighting',
      bannerImage: './assets/bedroom-suite.jpg'
    },
    {
      id: 'nordicnest-official',
      name: 'NordicNest Official',
      badge: 'Official',
      followers: '64.5k',
      rating: 4.9,
      following: true,
      tagline: 'Smart security and whole-home essentials',
      bannerImage: './assets/living-ambient.jpg'
    }
  ],
  bundles: [
    {
      id: 'bedroom-suite',
      name: 'Complete Smart Bedroom Automation Kit',
      shortName: 'Bedroom Suite',
      subtitle: 'Shades, Bulbs & Hub',
      roomType: 'Bedroom',
      price: 489.00,
      originalPrice: 599.00,
      saveAmount: 110,
      deviceCount: 4,
      image: './assets/bedroom-suite.jpg',
      highlights: ['Shades, bulbs & hub', '4-device automation bundle', '1-day professional installation included'],
      includedDevices: [
        { name: 'Smart Bulbs (2× Tunable Warm)', value: 68 },
        { name: 'Motorized Shades (Linen Roller)', value: 299 },
        { name: 'Matter Bridge Hub', value: 63 },
        { name: 'Smart Thermostat (KlimaDial)', value: 169 }
      ],
      installationNote: 'Ships in 2 business days. Certified technician setup, Apple Home pairing, and 2-year hardware warranty.'
    },
    {
      id: 'living-ambient',
      name: 'Living Ambient Bundle',
      shortName: 'Living Ambient',
      subtitle: 'Cove LEDs & Audio',
      roomType: 'Living Room',
      price: 629.00,
      originalPrice: 749.00,
      saveAmount: 120,
      deviceCount: 4,
      image: './assets/living-ambient.jpg',
      highlights: ['Cove lighting & home audio', 'A coordinated ambient room setup', 'Discuss compatibility with a designer'],
      includedDevices: [
        { name: 'Cove LED Strip Kit (Warm 2700K)', value: 189 },
        { name: 'NordicSound Home Speaker Pair', value: 340 },
        { name: 'LumaGlow Oak Smart Lamp', value: 64 },
        { name: 'Matter Bridge Hub', value: 156 }
      ],
      installationNote: 'Coordinated cove lighting and home audio with room planning from a smart-home designer.'
    }
  ],
  coupons: [
    { code: 'WELCOME5', amount: 5, minSpend: 50, label: '$5 OFF • Orders $50+', claimed: true, applied: true },
    { code: 'NEST20', amount: 20, minSpend: 150, label: '$20 OFF • Orders $150+', claimed: true, applied: false },
    { code: 'HOME50', amount: 50, minSpend: 300, label: '$50 OFF • Orders $300+', claimed: true, applied: false }
  ],
  cart: [
    { id: 'c1', productId: 'nordiclock-pro', variantLabel: 'Matte Black • Home Key', price: 179.00, qty: 1, selected: true },
    { id: 'c2', productId: 'auracam-2k', variantLabel: 'Matte White • Single Cam', price: 89.99, qty: 1, selected: true },
    { id: 'c3', productId: 'nordicair-pure-300', variantLabel: 'Warm White • HEPA-13', price: 149.00, qty: 1, selected: false }
  ],
  wishlist: ['nordiclock-pro', 'auracam-2k', 'veloclean-s7', 'klimadial-sense', 'nordicair-pure-300', 'lumaglow-lamp'],
  orders: [
    {
      id: 'NN20261203101',
      storeName: 'NordicNest Official',
      status: 'Shipped',
      productId: 'nordiclock-pro',
      productName: 'NordicLock Pro Smart Deadbolt',
      variant: 'Matte Black',
      qty: 1,
      total: 179.00,
      image: './assets/nordiclock-pro.jpg',
      trackingStep: 3,
      estimatedDelivery: 'Within 3–5 business days',
      createdAt: '2026-12-03T10:15:00Z'
    },
    {
      id: 'NN20261203102',
      storeName: 'AuraHome Studio',
      status: 'Processing',
      productId: 'auracam-2k',
      productName: 'AuraCam 2K Indoor Camera',
      variant: 'Matte White',
      qty: 2,
      total: 179.98,
      image: './assets/auracam-2k.jpg',
      trackingStep: 2,
      estimatedDelivery: 'Within 3–5 business days',
      createdAt: '2026-12-03T14:20:00Z'
    },
    {
      id: 'NN20261128088',
      storeName: 'NordicNest Official',
      status: 'Completed',
      productId: 'lumaglow-lamp',
      productName: 'LumaGlow Oak Smart Lamp',
      variant: 'Light Oak',
      qty: 1,
      total: 64.00,
      image: './assets/lumaglow-lamp.jpg',
      trackingStep: 5,
      estimatedDelivery: 'Delivered Nov 30, 2026',
      createdAt: '2026-11-28T09:00:00Z'
    }
  ],
  returns: [],
  reviews: [],
  consultations: [],
  connectedDevices: [
    { id: 'd1', name: 'NordicLock Pro', location: 'Front door • Added to your home', spec: 'Apple Home Key • Matte Black', status: 'Online' },
    { id: 'd2', name: 'AuraCam 2K', location: 'Living room • Added to your home', spec: 'Matte White • Indoor camera', status: 'Online' }
  ],
  notifications: [
    { id: 'n1', title: 'Your NordicLock order has shipped', subtitle: 'Order update • View package progress', tone: 'info', action: 'track' },
    { id: 'n2', title: 'Plan your whole-home setup', subtitle: 'A free consultation helps you choose a compatible kit.', tone: 'neutral', action: 'setup' },
    { id: 'n3', title: 'Your welcome coupon is ready', subtitle: 'Save $5 on an eligible order of $50 or more.', tone: 'warm', action: 'coupons' }
  ]
};

function readDB() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DATA, null, 2));
    return JSON.parse(JSON.stringify(INITIAL_DATA));
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

module.exports = { readDB, writeDB };
