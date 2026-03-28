/**
 * Page Routes - Serve HTML pages
 */

const express = require('express');
const router = express.Router();
const path = require('path');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const pub = (file) => path.join(__dirname, '..', 'public', file);

router.get('/', (req, res) => res.sendFile(pub('index.html')));
router.get('/services', (req, res) => res.sendFile(pub('services.html')));
router.get('/order', (req, res) => res.sendFile(pub('order.html')));
router.get('/login', (req, res) => res.sendFile(pub('login.html')));
router.get('/register', (req, res) => res.sendFile(pub('login.html')));
router.get('/contact', (req, res) => res.sendFile(pub('contact.html')));
router.get('/faq', (req, res) => res.sendFile(pub('faq.html')));
router.get('/terms', (req, res) => res.sendFile(pub('terms.html')));

// Protected pages
router.get('/dashboard', requireAuth, (req, res) => res.sendFile(pub('dashboard.html')));
router.get('/admin', requireAdmin, (req, res) => res.sendFile(pub('admin.html')));

module.exports = router;
