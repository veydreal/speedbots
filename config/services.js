/**
 * Services Configuration
 * All available services and their pricing
 */

const services = [
  // ─── Instagram ──────────────────────────────────────────────────
  {
    id: 'ig-followers',
    name: 'Instagram Followers',
    platform: 'instagram',
    serviceType: 'followers',
    description: 'Real-looking followers to boost your Instagram profile credibility and reach.',
    pricePerThousand: 4.99,
    minOrder: 100,
    maxOrder: 100000,
    deliveryTime: '1-6 hours',
    featured: true,
    badge: 'Most Popular',
    icon: '👥'
  },
  {
    id: 'ig-likes',
    name: 'Instagram Likes',
    platform: 'instagram',
    serviceType: 'likes',
    description: 'Boost engagement on your posts with high-quality Instagram likes.',
    pricePerThousand: 2.49,
    minOrder: 100,
    maxOrder: 50000,
    deliveryTime: '0-2 hours',
    featured: true,
    badge: 'Fast',
    icon: '❤️'
  },
  {
    id: 'ig-views',
    name: 'Instagram Views',
    platform: 'instagram',
    serviceType: 'views',
    description: 'Increase video & Reel views to improve algorithm reach and discoverability.',
    pricePerThousand: 0.69,
    minOrder: 500,
    maxOrder: 500000,
    deliveryTime: '0-1 hour',
    featured: false,
    badge: 'Best Value',
    icon: '👁️'
  },
  {
    id: 'ig-comments',
    name: 'Instagram Comments',
    platform: 'instagram',
    serviceType: 'comments',
    description: 'Custom comments to increase authentic-looking engagement on your posts.',
    pricePerThousand: 12.00,
    minOrder: 10,
    maxOrder: 5000,
    deliveryTime: '6-24 hours',
    featured: false,
    badge: '',
    icon: '💬'
  },
  // ─── TikTok ─────────────────────────────────────────────────────
  {
    id: 'tt-followers',
    name: 'TikTok Followers',
    platform: 'tiktok',
    serviceType: 'followers',
    description: 'Grow your TikTok audience fast with high-retention followers.',
    pricePerThousand: 5.99,
    minOrder: 100,
    maxOrder: 100000,
    deliveryTime: '1-12 hours',
    featured: true,
    badge: 'Hot 🔥',
    icon: '👤'
  },
  {
    id: 'tt-likes',
    name: 'TikTok Likes',
    platform: 'tiktok',
    serviceType: 'likes',
    description: 'Get more hearts on your TikTok videos to boost virality.',
    pricePerThousand: 1.99,
    minOrder: 100,
    maxOrder: 100000,
    deliveryTime: '0-2 hours',
    featured: true,
    badge: 'Popular',
    icon: '♥️'
  },
  {
    id: 'tt-views',
    name: 'TikTok Views',
    platform: 'tiktok',
    serviceType: 'views',
    description: 'Skyrocket your TikTok video views to increase For You Page exposure.',
    pricePerThousand: 0.29,
    minOrder: 1000,
    maxOrder: 1000000,
    deliveryTime: '0-30 minutes',
    featured: false,
    badge: 'Cheapest',
    icon: '▶️'
  },
  {
    id: 'tt-shares',
    name: 'TikTok Shares',
    platform: 'tiktok',
    serviceType: 'shares',
    description: 'Boost your content sharing signals for better algorithmic distribution.',
    pricePerThousand: 8.99,
    minOrder: 100,
    maxOrder: 10000,
    deliveryTime: '6-24 hours',
    featured: false,
    badge: '',
    icon: '🔁'
  },
  // ─── YouTube ────────────────────────────────────────────────────
  {
    id: 'yt-views',
    name: 'YouTube Views',
    platform: 'youtube',
    serviceType: 'views',
    description: 'High-retention YouTube views to improve ranking and monetization.',
    pricePerThousand: 1.89,
    minOrder: 500,
    maxOrder: 500000,
    deliveryTime: '24-72 hours',
    featured: false,
    badge: 'New',
    icon: '▶️'
  },
  {
    id: 'yt-likes',
    name: 'YouTube Likes',
    platform: 'youtube',
    serviceType: 'likes',
    description: 'Boost your like ratio to improve trust and discoverability.',
    pricePerThousand: 6.99,
    minOrder: 100,
    maxOrder: 20000,
    deliveryTime: '24-48 hours',
    featured: false,
    badge: '',
    icon: '👍'
  }
];

// Get price for a service and quantity
function calculatePrice(serviceId, quantity) {
  const service = services.find(s => s.id === serviceId);
  if (!service) return null;
  const price = (quantity / 1000) * service.pricePerThousand;
  return Math.max(price, 0.99).toFixed(2); // Minimum $0.99
}

module.exports = { services, calculatePrice };
