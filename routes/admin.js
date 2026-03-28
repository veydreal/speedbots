/**
 * Admin Routes
 */

const express = require('express');
const router = express.Router();
const { requireAdmin } = require('../middleware/auth');
const { OrderStore, UserStore } = require('../config/demoStore');
const { services } = require('../config/services');

// All admin routes require admin role
router.use(requireAdmin);

// ── Dashboard Stats ───────────────────────────────────────────────
router.get('/stats', (req, res) => {
  const stats = OrderStore.getStats();
  const users = UserStore.getAll();
  res.json({
    ...stats,
    totalUsers: users.filter(u => u.role === 'user').length
  });
});

// ── All Orders ────────────────────────────────────────────────────
router.get('/orders', (req, res) => {
  const orders = OrderStore.getAll();
  res.json(orders);
});

// ── Update Order Status ───────────────────────────────────────────
router.patch('/orders/:id', (req, res) => {
  const { status, progress } = req.body;
  const validStatuses = ['pending', 'processing', 'completed', 'failed', 'refunded'];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  const order = OrderStore.updateStatus(req.params.id, status, progress);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  res.json({ success: true, order });
});

// ── All Users ─────────────────────────────────────────────────────
router.get('/users', (req, res) => {
  const users = UserStore.getAll();
  res.json(users);
});

// ── All Services ──────────────────────────────────────────────────
router.get('/services', (req, res) => {
  res.json(services);
});

module.exports = router;
