const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Le nom du restaurant est obligatoire'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'La description est obligatoire']
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/400x300?text=Restaurant'
  },
  address: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    postalCode: String,
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  phone: {
    type: String,
    required: [true, 'Le numéro de téléphone est obligatoire']
  },
  email: {
    type: String,
    lowercase: true,
    trim: true
  },
  openingHours: {
    monday: { open: String, close: String },
    tuesday: { open: String, close: String },
    wednesday: { open: String, close: String },
    thursday: { open: String, close: String },
    friday: { open: String, close: String },
    saturday: { open: String, close: String },
    sunday: { open: String, close: String }
  },
  cuisine: {
    type: [String],
    enum: ['Tunisienne', 'Italienne', 'Française', 'Chinoise', 'Japonaise', 'Fast-Food', 'Pizza', 'Burger', 'Autre'],
    required: true
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  deliveryTime: {
    type: String,
    default: '30-45 min'
  },
  deliveryFee: {
    type: Number,
    default: 5,
    min: 0
  },
  minimumOrder: {
    type: Number,
    default: 10
  },
  isActive: {
    type: Boolean,
    default: true
  },
  categories: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual pour obtenir tous les plats du restaurant
restaurantSchema.virtual('meals', {
  ref: 'Meal',
  localField: '_id',
  foreignField: 'restaurant'
});

// Virtual pour obtenir tous les avis
restaurantSchema.virtual('reviews', {
  ref: 'Review',
  localField: '_id',
  foreignField: 'restaurant'
});

// Index pour la recherche
restaurantSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Restaurant', restaurantSchema);