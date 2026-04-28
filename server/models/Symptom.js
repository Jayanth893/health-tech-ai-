const mongoose = require('mongoose');

const symptomSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  symptoms: [{
    name: {
      type: String,
      required: true
    },
    severity: {
      type: String,
      enum: ['mild', 'moderate', 'severe'],
      default: 'mild'
    },
    bodyArea: String,
    duration: String,
    notes: String
  }],
  aiAnalysis: {
    possibleConditions: [{
      name: String,
      confidence: Number,
      severity: String
    }],
    recommendations: [String],
    precautions: [String],
    urgency: {
      type: String,
      enum: ['low', 'medium', 'high', 'emergency'],
      default: 'medium'
    }
  },
  status: {
    type: String,
    enum: ['analyzing', 'completed', 'archived'],
    default: 'analyzing'
  },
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
symptomSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for efficient queries
symptomSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('Symptom', symptomSchema);
