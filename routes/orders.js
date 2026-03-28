/**
 * Order Routes
 * Create and track orders
 */

const express = require('express');
const router = express.Router();
const { OrderStore } = require('../config/demoStore');
const { services, calculatePrice } = require('../config/services');

// ── Create Order ──────────────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { serviceId, platform, serviceType, targetUrl, quantity, email } = req.body;

    // Validate required fields
    if (!platform || !serviceType || !targetUrl || !quantity) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const qty = parseInt(quantity);
    if (isNaN(qty) || qty < 100) {
      return res.status(400).json({ error: 'Minimum order quantity is 100' });
    }

    // Find service for pricing
    const service = services.find(s =>
      s.platform === platform && s.serviceType === serviceType
    );
    if (!service) {
      return res.status(400).json({ error: 'Invalid service selected' });
    }

    if (qty < service.minOrder || qty > service.maxOrder) {
      return res.status(400).json({
        error: `Quantity must be between ${service.minOrder} and ${service.maxOrder}`
      });
    }

    const price = parseFloat(calculatePrice(service.id, qty));
    const userEmail = email || req.session.user?.email || 'guest@speedbots.com';
    const userId = req.session.user?._id;

    const order = OrderStore.create({
      userId,
      userEmail,
      platform,
      serviceType,
      targetUrl: targetUrl.trim(),
      quantity: qty,
      price
    });

    res.json({ success: true, order });

  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ error: 'Order submission failed' });
  }
});

// ── Get User Orders ───────────────────────────────────────────────
router.get('/my', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Login required' });
  }
  const orders = OrderStore.findByUser(req.session.user._id);
  res.json(orders);
});

// ── Get Order by ID ───────────────────────────────────────────────
router.get('/:id', (req, res) => {
  const order = OrderStore.findById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  // Only allow owner or admin to see order
  if (req.session.user?.role !== 'admin' &&
      order.userId !== req.session.user?._id) {
    return res.status(403).json({ error: 'Access denied' });
  }
  res.json(order);
});

// ── Calculate Price ───────────────────────────────────────────────
router.post('/calculate-price', (req, res) => {
  const { platform, serviceType, quantity } = req.body;
  const qty = parseInt(quantity);

  const service = services.find(s =>
    s.platform === platform && s.serviceType === serviceType
  );
  if (!service) return res.status(400).json({ error: 'Service not found' });

  const price = calculatePrice(service.id, qty);
  res.json({ price, service: service.name, quantity: qty });
});

module.exports = router;
