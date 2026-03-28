/**
 * Services Routes
 */

const express = require('express');
const router = express.Router();
const { services, calculatePrice } = require('../config/services');

// Get all services
router.get('/', (req, res) => {
  const { platform } = req.query;
  let result = services.filter(s => s.isActive !== false);
  if (platform) result = result.filter(s => s.platform === platform);
  res.json(result);
});

// Get featured services
router.get('/featured', (req, res) => {
  const featured = services.filter(s => s.featured);
  res.json(featured);
});

// Get service by ID
router.get('/:id', (req, res) => {
  const service = services.find(s => s.id === req.params.id);
  if (!service) return res.status(404).json({ error: 'Service not found' });
  res.json(service);
});

module.exports = router;
