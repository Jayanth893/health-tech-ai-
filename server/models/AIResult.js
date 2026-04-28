const mongoose = require('mongoose');

const aiResultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  symptomCheckId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Symptom',
    index: true
  },
  analysisType: {
    type: String,
    enum: ['symptom_analysis', 'health_risk', 'wellness_score', 'emergency_assessment'],
    required: true
  },
  inputData: {
    symptoms: [{
      name: String,
      severity: String,
      duration: String,
      bodyArea: String
    }],
    additionalContext: String,
    userLocation: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: [Number]
    }
  },
  primaryFindings: [{
    condition: String,
    confidence: {
      type: Number,
      min: 0,
      max: 1
    },
    severity: {
      type: String,
      enum: ['mild', 'moderate', 'severe', 'critical']
    },
    urgency: {
      type: String,
      enum: ['low', 'medium', 'high', 'emergency']
    }
  }],
  recommendations: [{
    type: {
      type: String,
      enum: ['immediate', 'short_term', 'long_term', 'lifestyle']
    },
    action: String,
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'urgent']
    }
  }],
  precautions: [String],
  riskFactors: [{
    factor: String,
    level: {
      type: String,
      enum: ['low', 'medium', 'high']
    },
    description: String
  }],
  suggestedActions: [{
    action: String,
    timeframe: String,
    resources: [String]
  }],
  nearbyResources: [{
    type: {
      type: String,
      enum: ['hospital', 'clinic', 'pharmacy', 'emergency_center']
    },
    name: String,
    distance: Number,
    address: String,
    phone: String,
    isOpen: Boolean
  }],
  disclaimer: {
    type: String,
    default: 'This AI analysis is for informational purposes only and should not replace professional medical advice.'
  },
  confidenceScore: {
    type: Number,
    min: 0,
    max: 100
  },
  modelVersion: String,
  processingTime: Number,
  isFollowedUp: {
    type: Boolean,
    default: false
  },
  userFeedback: {
    helpful: Boolean,
    accuracy: Number,
    comments: String,
    providedAt: Date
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
aiResultSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for efficient queries
aiResultSchema.index({ userId: 1, createdAt: -1 });
aiResultSchema.index({ symptomCheckId: 1 });
aiResultSchema.index({ analysisType: 1, createdAt: -1 });
aiResultSchema.index({ 'primaryFindings.urgency': 1 });

module.exports = mongoose.model('AIResult', aiResultSchema);
