export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  badge?: string;
  description: string;
  specs: { label: string; value: string }[];
  inStock: boolean;
  trending?: boolean;
  topRated?: boolean;
  newArrival?: boolean;
};

export type Category = {
  id: string;
  name: string;
  icon: string;
  image: string;
  count: string;
};

export type Brand = {
  id: string;
  name: string;
};

export type Testimonial = {
  id: string;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  product: string;
  review: string;
};

const px = (id: number, w = 600, h = 600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;

export const categories: Category[] = [
  { id: 'electronics', name: 'Electronics', icon: 'Smartphone', image: px(788946), count: '12,480 items' },
  { id: 'computers', name: 'Computers & Laptops', icon: 'Laptop', image: px(7974), count: '8,210 items' },
  { id: 'tvs', name: 'TVs & Appliances', icon: 'Tv', image: px(333984), count: '5,640 items' },
  { id: 'fashion', name: 'Fashion', icon: 'Shirt', image: px(996329), count: '24,100 items' },
  { id: 'footwear', name: 'Footwear', icon: 'Footprints', image: px(2529148), count: '9,870 items' },
  { id: 'watches', name: 'Watches', icon: 'Watch', image: px(277390), count: '3,420 items' },
  { id: 'beauty', name: 'Beauty', icon: 'Sparkles', image: px(2533266), count: '7,650 items' },
  { id: 'accessories', name: 'Accessories', icon: 'Gem', image: px(1152078), count: '6,300 items' },
  { id: 'home-kitchen', name: 'Home & Kitchen', icon: 'Home', image: px(1571460), count: '11,200 items' },
  { id: 'furniture', name: 'Furniture', icon: 'Sofa', image: px(1571463), count: '4,890 items' },
  { id: 'toys', name: 'Toys', icon: 'ToyBrick', image: px(207891), count: '5,100 items' },
  { id: 'sports', name: 'Sports & Fitness', icon: 'Dumbbell', image: px(1954524), count: '6,740 items' },
  { id: 'books', name: 'Books', icon: 'BookOpen', image: px(256541), count: '18,900 items' },
  { id: 'grocery', name: 'Grocery', icon: 'Apple', image: px(2611817), count: '15,300 items' },
  { id: 'pet', name: 'Pet Supplies', icon: 'PawPrint', image: px(406014), count: '3,200 items' },
  { id: 'automotive', name: 'Automotive', icon: 'Car', image: px(170811), count: '2,980 items' },
];

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Aurora Pro Wireless Headphones',
    brand: 'Sony',
    category: 'electronics',
    price: 249,
    originalPrice: 399,
    rating: 4.8,
    reviews: 2841,
    image: px(3394650),
    gallery: [px(3394650), px(3394651), px(3394652)],
    badge: 'Best Seller',
    description: 'Industry-leading noise cancellation with 30-hour battery life and premium leather earcups for all-day comfort.',
    specs: [
      { label: 'Driver', value: '30mm dynamic' },
      { label: 'Battery', value: '30 hours' },
      { label: 'Connectivity', value: 'Bluetooth 5.3' },
      { label: 'Weight', value: '254g' },
    ],
    inStock: true,
    trending: true,
    topRated: true,
  },
  {
    id: 'p2',
    name: 'Nimbus Ultra 14" Laptop',
    brand: 'Dell',
    category: 'computers',
    price: 1299,
    originalPrice: 1599,
    rating: 4.7,
    reviews: 1203,
    image: px(7974),
    gallery: [px(7974), px(18105)],
    badge: 'New Arrival',
    description: 'Ultra-thin aluminum chassis, 14-inch OLED display, and 18-hour battery for unstoppable productivity.',
    specs: [
      { label: 'CPU', value: 'Intel Core Ultra 7' },
      { label: 'RAM', value: '16GB LPDDR5' },
      { label: 'Storage', value: '1TB SSD' },
      { label: 'Display', value: '14" OLED 3K' },
    ],
    inStock: true,
    newArrival: true,
  },
  {
    id: 'p3',
    name: 'Vortex 4K Smart TV 55"',
    brand: 'LG',
    category: 'tvs',
    price: 699,
    originalPrice: 999,
    rating: 4.6,
    reviews: 876,
    image: px(333984),
    gallery: [px(333984), px(333984)],
    badge: 'Flash Deal',
    description: 'Dolby Vision IQ, 120Hz refresh rate, and webOS with all your favorite streaming apps built in.',
    specs: [
      { label: 'Resolution', value: '4K UHD' },
      { label: 'Refresh', value: '120Hz' },
      { label: 'HDR', value: 'Dolby Vision IQ' },
      { label: 'Size', value: '55 inches' },
    ],
    inStock: true,
    trending: true,
  },
  {
    id: 'p4',
    name: 'Lumen Cashmere Overcoat',
    brand: 'Nike',
    category: 'fashion',
    price: 189,
    originalPrice: 299,
    rating: 4.9,
    reviews: 542,
    image: px(996329),
    gallery: [px(996329), px(996329)],
    badge: 'Premium',
    description: 'Tailored from Italian cashmere with a timeless silhouette that elevates any wardrobe.',
    specs: [
      { label: 'Material', value: '100% Cashmere' },
      { label: 'Fit', value: 'Tailored' },
      { label: 'Care', value: 'Dry clean' },
      { label: 'Origin', value: 'Italy' },
    ],
    inStock: true,
    topRated: true,
  },
  {
    id: 'p5',
    name: 'Stride Air Running Shoes',
    brand: 'Adidas',
    category: 'footwear',
    price: 129,
    originalPrice: 179,
    rating: 4.7,
    reviews: 1923,
    image: px(2529148),
    gallery: [px(2529148), px(2529148)],
    badge: 'Trending',
    description: 'Responsive cushioning and breathable knit upper for a weightless, energized run.',
    specs: [
      { label: 'Cushioning', value: 'Boost foam' },
      { label: 'Upper', value: 'Primeknit' },
      { label: 'Weight', value: '265g' },
      { label: 'Drop', value: '8mm' },
    ],
    inStock: true,
    trending: true,
  },
  {
    id: 'p6',
    name: 'Meridian Automatic Watch',
    brand: 'Sony',
    category: 'watches',
    price: 349,
    originalPrice: 499,
    rating: 4.8,
    reviews: 412,
    image: px(277390),
    gallery: [px(277390), px(277390)],
    badge: 'Luxury',
    description: 'Swiss automatic movement housed in a sapphire crystal case with a genuine leather strap.',
    specs: [
      { label: 'Movement', value: 'Automatic' },
      { label: 'Crystal', value: 'Sapphire' },
      { label: 'Water Resist', value: '100m' },
      { label: 'Strap', value: 'Leather' },
    ],
    inStock: true,
    topRated: true,
  },
  {
    id: 'p7',
    name: 'Glow Radiance Serum Set',
    brand: 'Boat',
    category: 'beauty',
    price: 79,
    originalPrice: 129,
    rating: 4.5,
    reviews: 3201,
    image: px(2533266),
    gallery: [px(2533266), px(2533266)],
    badge: 'Flash Deal',
    description: 'A three-step routine with vitamin C, hyaluronic acid, and retinol for visibly radiant skin.',
    specs: [
      { label: 'Volume', value: '3 x 30ml' },
      { label: 'Skin Type', value: 'All' },
      { label: 'Cruelty-Free', value: 'Yes' },
      { label: 'Vegan', value: 'Yes' },
    ],
    inStock: true,
  },
  {
    id: 'p8',
    name: 'Atlas Leather Backpack',
    brand: 'HP',
    category: 'accessories',
    price: 159,
    originalPrice: 219,
    rating: 4.6,
    reviews: 689,
    image: px(1152078),
    gallery: [px(1152078), px(1152078)],
    badge: 'New Arrival',
    description: 'Full-grain leather with a padded 16" laptop sleeve and weatherproof lining.',
    specs: [
      { label: 'Material', value: 'Full-grain leather' },
      { label: 'Capacity', value: '22L' },
      { label: 'Laptop Fit', value: '16 inches' },
      { label: 'Warranty', value: '2 years' },
    ],
    inStock: true,
    newArrival: true,
  },
  {
    id: 'p9',
    name: 'Hearth Ceramic Cookware Set',
    brand: 'Philips',
    category: 'home-kitchen',
    price: 199,
    originalPrice: 299,
    rating: 4.7,
    reviews: 1024,
    image: px(1571460),
    gallery: [px(1571460), px(1571460)],
    badge: 'Best Seller',
    description: '10-piece non-toxic ceramic set with even heat distribution and dishwasher-safe convenience.',
    specs: [
      { label: 'Pieces', value: '10' },
      { label: 'Material', value: 'Ceramic' },
      { label: 'Induction', value: 'Yes' },
      { label: 'Oven Safe', value: '220°C' },
    ],
    inStock: true,
    topRated: true,
  },
  {
    id: 'p10',
    name: 'Cloud Modular Sofa',
    brand: 'Apple',
    category: 'furniture',
    price: 899,
    originalPrice: 1299,
    rating: 4.8,
    reviews: 287,
    image: px(1571463),
    gallery: [px(1571463), px(1571463)],
    badge: 'Premium',
    description: 'A configurable 3-seat sofa with stain-resistant boucle fabric and high-resilience foam.',
    specs: [
      { label: 'Seats', value: '3' },
      { label: 'Fabric', value: 'Boucle' },
      { label: 'Frame', value: 'Solid wood' },
      { label: 'Warranty', value: '5 years' },
    ],
    inStock: true,
  },
  {
    id: 'p11',
    name: 'Pulse Smartwatch Series 8',
    brand: 'Samsung',
    category: 'electronics',
    price: 299,
    originalPrice: 399,
    rating: 4.6,
    reviews: 4521,
    image: px(4370375),
    gallery: [px(4370375), px(4370375)],
    badge: 'Trending',
    description: 'Always-on retina display, ECG sensor, and 18-hour battery with fast charging.',
    specs: [
      { label: 'Display', value: '1.9" AMOLED' },
      { label: 'Battery', value: '18 hours' },
      { label: 'Water Resist', value: '50m' },
      { label: 'GPS', value: 'Dual-band' },
    ],
    inStock: true,
    trending: true,
    newArrival: true,
  },
  {
    id: 'p12',
    name: 'Voyager Pro Camera Drone',
    brand: 'Lenovo',
    category: 'electronics',
    price: 799,
    originalPrice: 1099,
    rating: 4.7,
    reviews: 612,
    image: px(4427581),
    gallery: [px(4427581), px(4427581)],
    badge: 'Flash Deal',
    description: '4K HDR camera with 3-axis gimbal, 40-minute flight time, and 15km transmission range.',
    specs: [
      { label: 'Camera', value: '4K HDR' },
      { label: 'Flight Time', value: '40 min' },
      { label: 'Range', value: '15km' },
      { label: 'Weight', value: '249g' },
    ],
    inStock: true,
    trending: true,
  },
];

export const brands: Brand[] = [
  { id: 'b1', name: 'Apple' },
  { id: 'b2', name: 'Samsung' },
  { id: 'b3', name: 'Sony' },
  { id: 'b4', name: 'Dell' },
  { id: 'b5', name: 'HP' },
  { id: 'b6', name: 'Nike' },
  { id: 'b7', name: 'Adidas' },
  { id: 'b8', name: 'Puma' },
  { id: 'b9', name: 'Lenovo' },
  { id: 'b10', name: 'LG' },
  { id: 'b11', name: 'Philips' },
  { id: 'b12', name: 'Boat' },
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sophia Bennett',
    location: 'New York, USA',
    avatar: px(1239291, 200, 200),
    rating: 5,
    product: 'Aurora Pro Wireless Headphones',
    review: 'The sound quality is unreal and the noise cancellation is perfect for my daily commute. NovaMart delivered it in two days!',
  },
  {
    id: 't2',
    name: 'Marcus Lee',
    location: 'London, UK',
    avatar: px(220453, 200, 200),
    rating: 5,
    product: 'Nimbus Ultra 14" Laptop',
    review: 'Sleek, powerful, and the battery genuinely lasts all day. The checkout was seamless and the packaging was premium.',
  },
  {
    id: 't3',
    name: 'Amara Okafor',
    location: 'Lagos, Nigeria',
    avatar: px(1130626, 200, 200),
    rating: 4,
    product: 'Glow Radiance Serum Set',
    review: 'My skin has never looked better. The three-step routine is so easy to follow. Will definitely reorder from NovaMart.',
  },
  {
    id: 't4',
    name: 'Daniel Schmidt',
    location: 'Berlin, Germany',
    avatar: px(1681010, 200, 200),
    rating: 5,
    product: 'Voyager Pro Camera Drone',
    review: 'Incredible footage quality and the controls are intuitive even for a beginner. Customer support helped me pick the right model.',
  },
  {
    id: 't5',
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    avatar: px(733872, 200, 200),
    rating: 5,
    product: 'Cloud Modular Sofa',
    review: 'The most comfortable sofa I have ever owned. Delivery was on time and the quality exceeds the price. Highly recommend NovaMart.',
  },
];

export const faqs = [
  {
    category: 'Shipping',
    items: [
      { q: 'How long does delivery take?', a: 'Standard delivery takes 2-5 business days. Express options deliver next-day in most metro areas.' },
      { q: 'Do you ship internationally?', a: 'Yes, NovaMart ships to over 90 countries. International shipping times vary by destination.' },
    ],
  },
  {
    category: 'Returns',
    items: [
      { q: 'What is your return policy?', a: 'You can return any item within 30 days of delivery for a full refund, provided it is unused and in original packaging.' },
      { q: 'How do I start a return?', a: 'Go to your order history, select the item, and click "Request Return". We will email you a prepaid label.' },
    ],
  },
  {
    category: 'Payments',
    items: [
      { q: 'What payment methods are accepted?', a: 'We accept all major credit/debit cards, PayPal, Apple Pay, Google Pay, and NovaMart wallet credit.' },
      { q: 'Is checkout secure?', a: 'Yes. All transactions are encrypted with 256-bit SSL and processed through PCI-compliant gateways.' },
    ],
  },
  {
    category: 'Warranty',
    items: [
      { q: 'Do products come with a warranty?', a: 'Most electronics include a 1-2 year manufacturer warranty. Extended protection plans are available at checkout.' },
    ],
  },
  {
    category: 'Orders',
    items: [
      { q: 'How do I track my order?', a: 'Once your order ships, you will receive a tracking link via email and SMS. You can also track it from your dashboard.' },
      { q: 'Can I modify or cancel my order?', a: 'Orders can be modified within 1 hour of placing them. After that, please contact support for assistance.' },
    ],
  },
];

export const stats = [
  { label: 'Products', value: '1M+', icon: 'Package' },
  { label: 'Happy Customers', value: '50K+', icon: 'Users' },
  { label: 'Trusted Brands', value: '500+', icon: 'Award' },
  { label: 'Positive Reviews', value: '99%', icon: 'Star' },
];

export const features = [
  { title: 'Secure Payments', desc: '256-bit SSL encryption and PCI-compliant gateways keep every transaction safe.', icon: 'ShieldCheck' },
  { title: 'Fast Delivery', desc: 'Next-day express in metro areas and 2-5 day standard shipping nationwide.', icon: 'Truck' },
  { title: 'Genuine Products', desc: 'Every item is sourced directly from authorized brands and verified vendors.', icon: 'BadgeCheck' },
  { title: 'Easy Returns', desc: '30-day hassle-free returns with prepaid labels on every eligible order.', icon: 'RefreshCw' },
  { title: 'Best Prices', desc: 'Price-match guarantee ensures you always get the most competitive deal.', icon: 'Tag' },
  { title: '24/7 Support', desc: 'Our customer care team is available around the clock via chat, email, and phone.', icon: 'Headphones' },
  { title: 'Warranty Protection', desc: 'Extended protection plans and manufacturer warranties on eligible products.', icon: 'Lock' },
  { title: 'Order Tracking', desc: 'Real-time tracking from warehouse to your doorstep with instant notifications.', icon: 'MapPin' },
];
