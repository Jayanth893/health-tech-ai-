const mongoose = require('mongoose');

const emergencyContactSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  name: {
    type: String,
    required: true
  },
  relation: {
    type: String,
    required: true,
    enum: ['spouse', 'parent', 'sibling', 'child', 'friend', 'doctor', 'other']
  },
  phone: {
    type: String,
    required: true
  },
  email: String,
  address: String,
  isPrimary: {
    type: Boolean,
    default: false
  },
  priority: {
    type: Number,
    default: 0
  },
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt timestamp before saving
emergencyContactSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for efficient queries
emergencyContactSchema.index({ userId: 1, priority: -1 });

module.exports = mongoose.model('EmergencyContact', emergencyContactSchema);
