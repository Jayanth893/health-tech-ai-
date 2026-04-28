const mongoose = require('mongoose');

const healthHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  type: {
    type: String,
    enum: ['checkup', 'lab_report', 'imaging', 'prescription', 'vaccination', 'surgery', 'other'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: String,
  doctor: {
    name: String,
    specialty: String,
    hospital: String
  },
  date: {
    type: Date,
    required: true
  },
  findings: [String],
  diagnosis: String,
  treatment: String,
  medications: [{
    name: String,
    dosage: String,
    duration: String
  }],
  followUpDate: Date,
  attachments: [{
    name: String,
    url: String,
    type: String,
    size: Number
  }],
  tags: [String],
  isConfidential: {
    type: Boolean,
    default: false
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
healthHistorySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for efficient queries
healthHistorySchema.index({ userId: 1, date: -1 });
healthHistorySchema.index({ userId: 1, type: 1, date: -1 });

module.exports = mongoose.model('HealthHistory', healthHistorySchema);
