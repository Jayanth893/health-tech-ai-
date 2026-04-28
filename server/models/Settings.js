const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
    index: true
  },
  notifications: {
    medicineReminders: {
      enabled: {
        type: Boolean,
        default: true
      },
      advanceNotice: {
        type: Number,
        default: 15,
        comment: 'Minutes before reminder time'
      },
      channels: [{
        type: String,
        enum: ['push', 'email', 'sms', 'in_app'],
        default: 'push'
      }]
    },
    appointmentReminders: {
      enabled: {
        type: Boolean,
        default: true
      },
      advanceNotice: {
        type: Number,
        default: 60,
        comment: 'Minutes before appointment'
      },
      channels: [{
        type: String,
        enum: ['push', 'email', 'sms', 'in_app'],
        default: ['push', 'email']
      }]
    },
    healthTips: {
      enabled: {
        type: Boolean,
        default: true
      },
      frequency: {
        type: String,
        enum: ['daily', 'weekly', 'monthly'],
        default: 'daily'
      },
      channels: [{
        type: String,
        enum: ['push', 'email', 'in_app'],
        default: 'push'
      }]
    },
    emergencyAlerts: {
      enabled: {
        type: Boolean,
        default: true
      },
      channels: [{
        type: String,
        enum: ['push', 'sms', 'email', 'in_app'],
        default: ['push', 'sms']
      }]
    },
    weeklyReports: {
      enabled: {
        type: Boolean,
        default: false
      },
      dayOfWeek: {
        type: String,
        enum: ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'],
        default: 'sunday'
      },
      channels: [{
        type: String,
        enum: ['email', 'in_app'],
        default: 'email'
      }]
    },
    quietHours: {
      enabled: {
        type: Boolean,
        default: false
      },
      startTime: String,
      endTime: String,
      timezone: {
        type: String,
        default: 'UTC'
      }
    }
  },
  privacy: {
    shareDataWithDoctors: {
      type: Boolean,
      default: false
    },
    shareAnonymousData: {
      type: Boolean,
      default: false,
      comment: 'For research and improvement'
    },
    dataRetentionPeriod: {
      type: Number,
      default: 365,
      comment: 'Days to retain data'
    },
    enableTwoFactorAuth: {
      type: Boolean,
      default: false
    }
  },
  display: {
    language: {
      type: String,
      enum: ['en', 'es', 'fr', 'de', 'zh', 'ja', 'hi'],
      default: 'en'
    },
    theme: {
      type: String,
      enum: ['light', 'dark', 'auto'],
      default: 'auto'
    },
    units: {
      type: String,
      enum: ['metric', 'imperial'],
      default: 'metric'
    },
    dateFormat: {
      type: String,
      enum: ['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD'],
      default: 'MM/DD/YYYY'
    },
    timezone: {
      type: String,
      default: 'UTC'
    }
  },
  accessibility: {
    fontSize: {
      type: String,
      enum: ['small', 'medium', 'large', 'extra_large'],
      default: 'medium'
    },
    highContrastMode: {
      type: Boolean,
      default: false
    },
    reduceMotion: {
      type: Boolean,
      default: false
    },
    screenReader: {
      type: Boolean,
      default: false
    }
  },
  emergency: {
    sosEnabled: {
      type: Boolean,
      default: true
    },
    sosConfirmationRequired: {
      type: Boolean,
      default: true
    },
    autoShareLocation: {
      type: Boolean,
      default: true
    },
    emergencyContactsNotification: {
      type: Boolean,
      default: true
    }
  },
  integrations: {
    googleFit: {
      connected: {
        type: Boolean,
        default: false
      },
      lastSync: Date
    },
    appleHealth: {
      connected: {
        type: Boolean,
        default: false
      },
      lastSync: Date
    },
    fitbit: {
      connected: {
        type: Boolean,
        default: false
      },
      lastSync: Date
    }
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
settingsSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for efficient queries
settingsSchema.index({ userId: 1 });

module.exports = mongoose.model('Settings', settingsSchema);
