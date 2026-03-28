/**
 * Service Model
 * Defines available services and their pricing
 */

const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  platform: {
    type: String,
    enum: ['instagram', 'tiktok', 'youtube', 'twitter', 'facebook'],
    required: true
  },
  serviceType: {
    type: String,
    enum: ['followers', 'likes', 'views', 'comments', 'shares'],
    required: true
  },
  description: { type: String },
  pricePerThousand: { type: Number, required: true }, // Price per 1000 units
  minOrder: { type: Number, default: 100 },
  maxOrder: { type: Number, default: 100000 },
  deliveryTime: { type: String, default: '24-48 hours' },
  isActive: { type: Boolean, default: true },
  featured: { type: Boolean, default: false },
  badge: { type: String, default: '' } // e.g. "Most Popular", "New", "Hot"
});

// Calculate price for a given quantity
serviceSchema.methods.calculatePrice = function(quantity) {
  return ((quantity / 1000) * this.pricePerThousand).toFixed(2);
};

module.exports = mongoose.model('Service', serviceSchema);
