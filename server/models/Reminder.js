const mongoose = require('mongoose');

const reminderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  type: {
    type: String,
    enum: ['medicine', 'appointment', 'health_check', 'exercise', 'hydration', 'custom'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: String,
  relatedId: {
    type: mongoose.Schema.Types.ObjectId,
    refPath: 'type'
  },
  schedule: {
    frequency: {
      type: String,
      enum: ['once', 'daily', 'weekly', 'bi_weekly', 'monthly', 'yearly', 'custom'],
      required: true
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: Date,
    time: String,
    daysOfWeek: [{
      type: String,
      enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
    }],
    dayOfMonth: Number,
    customInterval: Number,
    timezone: {
      type: String,
      default: 'UTC'
    }
  },
  notificationSettings: {
    advanceNotice: {
      type: Number,
      default: 15,
      comment: 'Minutes before reminder to notify'
    },
    repeatNotification: {
      enabled: Boolean,
      interval: Number,
      maxRepeats: Number
    },
    channels: [{
      type: String,
      enum: ['push', 'email', 'sms', 'in_app'],
      default: 'push'
    }]
  },
  status: {
    type: String,
    enum: ['active', 'paused', 'completed', 'cancelled'],
    default: 'active'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  completionHistory: [{
    scheduledFor: Date,
    completedAt: Date,
    status: {
      type: String,
      enum: ['completed', 'missed', 'skipped', 'delayed']
    },
    notes: String
  }],
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  nextOccurrence: Date,
  lastCompleted: Date,
  totalCompletions: {
    type: Number,
    default: 0
  },
  totalMissed: {
    type: Number,
    default: 0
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
reminderSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Calculate next occurrence
reminderSchema.methods.calculateNextOccurrence = function() {
  const now = new Date();
  const schedule = this.schedule;
  
  if (this.status !== 'active' || (schedule.endDate && now > schedule.endDate)) {
    this.nextOccurrence = null;
    return null;
  }
  
  let nextDate = new Date(schedule.startDate);
  
  // If the start date is in the past, calculate from today
  if (nextDate < now) {
    nextDate = new Date(now);
  }
  
  switch (schedule.frequency) {
    case 'daily':
      if (schedule.time) {
        const [hours, minutes] = schedule.time.split(':');
        nextDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      }
      if (nextDate <= now) {
        nextDate.setDate(nextDate.getDate() + 1);
      }
      break;
      
    case 'weekly':
      if (schedule.daysOfWeek && schedule.daysOfWeek.length > 0) {
        const dayMap = {
          'sunday': 0, 'monday': 1, 'tuesday': 2, 'wednesday': 3,
          'thursday': 4, 'friday': 5, 'saturday': 6
        };
        const targetDays = schedule.daysOfWeek.map(d => dayMap[d]).sort();
        const currentDay = now.getDay();
        
        let found = false;
        for (const targetDay of targetDays) {
          if (targetDay >= currentDay) {
            const daysToAdd = targetDay - currentDay;
            nextDate.setDate(now.getDate() + daysToAdd);
            found = true;
            break;
          }
        }
        if (!found) {
          const daysToAdd = 7 - currentDay + targetDays[0];
          nextDate.setDate(now.getDate() + daysToAdd);
        }
      }
      if (schedule.time) {
        const [hours, minutes] = schedule.time.split(':');
        nextDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      }
      break;
      
    case 'monthly':
      if (schedule.dayOfMonth) {
        nextDate.setDate(schedule.dayOfMonth);
        if (nextDate <= now) {
          nextDate.setMonth(nextDate.getMonth() + 1);
        }
      }
      if (schedule.time) {
        const [hours, minutes] = schedule.time.split(':');
        nextDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      }
      break;
      
    case 'once':
      if (nextDate <= now) {
        this.status = 'completed';
        this.nextOccurrence = null;
      }
      break;
      
    default:
      this.nextOccurrence = schedule.startDate;
  }
  
  this.nextOccurrence = nextDate;
  return nextDate;
};

// Index for efficient queries
reminderSchema.index({ userId: 1, status: 1, nextOccurrence: 1 });
reminderSchema.index({ userId: 1, type: 1 });
reminderSchema.index({ nextOccurrence: 1, status: 1 });

module.exports = mongoose.model('Reminder', reminderSchema);
