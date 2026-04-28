const mongoose = require('mongoose');

const chatMessageSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['user', 'assistant', 'system'],
    required: true
  },
  content: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }
});

const chatHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  sessionId: {
    type: String,
    required: true,
    index: true
  },
  title: {
    type: String,
    default: 'New Chat'
  },
  messages: [chatMessageSchema],
  category: {
    type: String,
    enum: ['general', 'symptoms', 'medicine', 'mental_health', 'nutrition', 'fitness', 'emergency'],
    default: 'general'
  },
  tags: [String],
  isArchived: {
    type: Boolean,
    default: false
  },
  lastMessageAt: {
    type: Date,
    default: Date.now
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
chatHistorySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  if (this.messages.length > 0) {
    this.lastMessageAt = this.messages[this.messages.length - 1].timestamp;
  }
  next();
});

// Index for efficient queries
chatHistorySchema.index({ userId: 1, lastMessageAt: -1 });
chatHistorySchema.index({ userId: 1, isArchived: 1, lastMessageAt: -1 });

module.exports = mongoose.model('ChatHistory', chatHistorySchema);
