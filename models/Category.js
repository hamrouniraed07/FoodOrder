const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Le nom de la catégorie est obligatoire'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/200x200?text=Category'
  },
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: [true, 'Le restaurant est obligatoire']
  },
  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual pour obtenir tous les plats de cette catégorie
categorySchema.virtual('meals', {
  ref: 'Meal',
  localField: '_id',
  foreignField: 'category'
});

// Index pour éviter les doublons de nom par restaurant
categorySchema.index({ name: 1, restaurant: 1 }, { unique: true });

module.exports = mongoose.model('Category', categorySchema);