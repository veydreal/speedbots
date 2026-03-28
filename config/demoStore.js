/**
 * In-Memory Demo Store
 * Used when MongoDB is not available — provides full demo functionality
 */

const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

// Seed data
const demoUsers = [
  {
    _id: 'user1',
    username: 'demo_user',
    email: 'demo@speedbots.com',
    password: bcrypt.hashSync('demo123', 10),
    role: 'user',
    balance: 45.00,
    totalSpent: 120.00,
    createdAt: new Date('2024-01-15')
  },
  {
    _id: 'admin1',
    username: 'admin',
    email: process.env.ADMIN_EMAIL || 'admin@speedbots.com',
    password: bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'admin123', 10),
    role: 'admin',
    balance: 0,
    totalSpent: 0,
    createdAt: new Date('2024-01-01')
  }
];

const demoOrders = [
  {
    _id: 'order1',
    orderId: 'SB-A1B2C3',
    userId: 'user1',
    userEmail: 'demo@speedbots.com',
    platform: 'instagram',
    serviceType: 'followers',
    targetUrl: '@demo_user',
    quantity: 1000,
    price: 4.99,
    status: 'completed',
    progress: 100,
    createdAt: new Date(Date.now() - 86400000 * 2),
    completedAt: new Date(Date.now() - 86400000)
  },
  {
    _id: 'order2',
    orderId: 'SB-D4E5F6',
    userId: 'user1',
    userEmail: 'demo@speedbots.com',
    platform: 'tiktok',
    serviceType: 'likes',
    targetUrl: 'tiktok.com/@demo/video/123',
    quantity: 500,
    price: 1.99,
    status: 'processing',
    progress: 65,
    createdAt: new Date(Date.now() - 3600000)
  },
  {
    _id: 'order3',
    orderId: 'SB-G7H8I9',
    userId: 'user1',
    userEmail: 'demo@speedbots.com',
    platform: 'instagram',
    serviceType: 'views',
    targetUrl: 'instagram.com/p/xyz123',
    quantity: 5000,
    price: 3.49,
    status: 'pending',
    progress: 0,
    createdAt: new Date(Date.now() - 600000)
  }
];

// Store references (mutable arrays)
const store = {
  users: [...demoUsers],
  orders: [...demoOrders]
};

// ── User helpers ──────────────────────────────────────────────────
const UserStore = {
  findByEmail: (email) => store.users.find(u => u.email === email.toLowerCase()),
  findById: (id) => store.users.find(u => u._id === id),
  findByUsername: (username) => store.users.find(u => u.username === username),
  create: async ({ username, email, password }) => {
    const hashed = await bcrypt.hash(password, 10);
    const user = {
      _id: 'user_' + uuidv4().split('-')[0],
      username,
      email: email.toLowerCase(),
      password: hashed,
      role: 'user',
      balance: 0,
      totalSpent: 0,
      createdAt: new Date()
    };
    store.users.push(user);
    return user;
  },
  comparePassword: async (user, password) => bcrypt.compare(password, user.password),
  toSafe: (user) => {
    const { password, ...safe } = user;
    return safe;
  },
  getAll: () => store.users.map(u => { const { password, ...s } = u; return s; })
};

// ── Order helpers ─────────────────────────────────────────────────
const OrderStore = {
  findByUser: (userId) => store.orders.filter(o => o.userId === userId)
    .sort((a, b) => b.createdAt - a.createdAt),
  findById: (id) => store.orders.find(o => o._id === id || o.orderId === id),
  getAll: () => [...store.orders].sort((a, b) => b.createdAt - a.createdAt),
  create: (data) => {
    const order = {
      _id: 'order_' + uuidv4().split('-')[0],
      orderId: 'SB-' + uuidv4().split('-')[0].toUpperCase(),
      status: 'pending',
      progress: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      ...data
    };
    store.orders.push(order);
    // Simulate auto-processing
    simulateOrderProcessing(order._id);
    return order;
  },
  updateStatus: (id, status, progress) => {
    const order = store.orders.find(o => o._id === id || o.orderId === id);
    if (order) {
      order.status = status;
      if (progress !== undefined) order.progress = progress;
      order.updatedAt = new Date();
      if (status === 'completed') {
        order.completedAt = new Date();
        order.progress = 100;
      }
    }
    return order;
  },
  getStats: () => ({
    total: store.orders.length,
    pending: store.orders.filter(o => o.status === 'pending').length,
    processing: store.orders.filter(o => o.status === 'processing').length,
    completed: store.orders.filter(o => o.status === 'completed').length,
    revenue: store.orders.filter(o => o.status !== 'refunded')
      .reduce((sum, o) => sum + o.price, 0).toFixed(2)
  })
};

// Simulate order status progression: pending → processing → completed
function simulateOrderProcessing(orderId) {
  setTimeout(() => {
    const order = store.orders.find(o => o._id === orderId);
    if (order && order.status === 'pending') {
      order.status = 'processing';
      order.progress = 10;
      order.updatedAt = new Date();
    }
  }, 5000); // 5s → processing

  // Gradually increase progress
  let progress = 10;
  const progressInterval = setInterval(() => {
    const order = store.orders.find(o => o._id === orderId);
    if (!order || order.status !== 'processing') {
      clearInterval(progressInterval);
      return;
    }
    progress += Math.floor(Math.random() * 15) + 5;
    if (progress >= 100) {
      order.progress = 100;
      order.status = 'completed';
      order.completedAt = new Date();
      order.updatedAt = new Date();
      clearInterval(progressInterval);
    } else {
      order.progress = progress;
      order.updatedAt = new Date();
    }
  }, 8000); // Every 8s increase progress
}

module.exports = { UserStore, OrderStore };
