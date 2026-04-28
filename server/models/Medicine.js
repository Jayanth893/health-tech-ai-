const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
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
  dosage: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['tablet', 'capsule', 'liquid', 'injection', 'inhaler', 'other'],
    default: 'tablet'
  },
  frequency: {
    type: String,
    enum: ['daily', 'weekly', 'bi-weekly', 'monthly', 'as-needed'],
    default: 'daily'
  },
  reminderTime: {
    type: String,
    required: true
  },
  quantity: {
    total: {
      type: Number,
      default: 0
    },
    remaining: {
      type: Number,
      default: 0
    },
    unit: {
      type: String,
      default: 'pills'
    }
  },
  notes: String,
  isActive: {
    type: Boolean,
    default: true
  },
  startDate: {
    type: Date,
    default: Date.now
  },
  endDate: Date,
  takenHistory: [{
    date: {
      type: Date,
      required: true
    },
    taken: {
      type: Boolean,
      required: true
    },
    notes: String
  }],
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
medicineSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for efficient queries
medicineSchema.index({ userId: 1, isActive: 1, reminderTime: 1 });
medicineSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('Medicine', medicineSchema);
