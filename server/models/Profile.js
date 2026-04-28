const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
    index: true
  },
  personalInfo: {
    firstName: String,
    lastName: String,
    dateOfBirth: Date,
    gender: {
      type: String,
      enum: ['male', 'female', 'other', 'prefer_not_to_say'],
      default: 'prefer_not_to_say'
    },
    bloodType: {
      type: String,
      enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'unknown'],
      default: 'unknown'
    },
    height: {
      value: Number,
      unit: {
        type: String,
        enum: ['cm', 'ft'],
        default: 'cm'
      }
    },
    weight: {
      value: Number,
      unit: {
        type: String,
        enum: ['kg', 'lbs'],
        default: 'kg'
      }
    },
    phone: String,
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String
    }
  },
  medicalInfo: {
    allergies: [{
      name: String,
      severity: {
        type: String,
        enum: ['mild', 'moderate', 'severe'],
        default: 'moderate'
      },
      reaction: String
    }],
    chronicConditions: [{
      name: String,
      diagnosedDate: Date,
      status: {
        type: String,
        enum: ['active', 'managed', 'resolved'],
        default: 'active'
      },
      notes: String
    }],
    medications: [{
      name: String,
      dosage: String,
      frequency: String,
      prescribedBy: String,
      startDate: Date
    }],
    surgeries: [{
      name: String,
      date: Date,
      hospital: String,
      surgeon: String,
      notes: String
    }],
    familyHistory: [{
      condition: String,
      relationship: String,
      notes: String
    }]
  },
  healthMetrics: {
    bmi: Number,
    bmiCategory: String,
    bloodPressure: {
      systolic: Number,
      diastolic: Number,
      lastMeasured: Date
    },
    heartRate: {
      resting: Number,
      lastMeasured: Date
    },
    bloodSugar: {
      fasting: Number,
      lastMeasured: Date
    }
  },
  insurance: {
    provider: String,
    policyNumber: String,
    groupNumber: String,
    memberID: String,
    expiryDate: Date
  },
  preferences: {
    language: {
      type: String,
      default: 'en'
    },
    timezone: {
      type: String,
      default: 'UTC'
    },
    units: {
      type: String,
      enum: ['metric', 'imperial'],
      default: 'metric'
    }
  },
  isProfileComplete: {
    type: Boolean,
    default: false
  },
  completionPercentage: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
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
profileSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  
  // Calculate profile completion percentage
  let completedFields = 0;
  let totalFields = 0;
  
  // Personal info fields
  totalFields += 7;
  if (this.personalInfo.firstName) completedFields++;
  if (this.personalInfo.lastName) completedFields++;
  if (this.personalInfo.dateOfBirth) completedFields++;
  if (this.personalInfo.gender !== 'prefer_not_to_say') completedFields++;
  if (this.personalInfo.bloodType !== 'unknown') completedFields++;
  if (this.personalInfo.height?.value) completedFields++;
  if (this.personalInfo.weight?.value) completedFields++;
  
  this.completionPercentage = Math.round((completedFields / totalFields) * 100);
  this.isProfileComplete = this.completionPercentage >= 80;
  
  next();
});

// Index for efficient queries
profileSchema.index({ userId: 1 });
profileSchema.index({ 'personalInfo.bloodType': 1 });
profileSchema.index({ 'medicalInfo.chronicConditions.status': 1 });

module.exports = mongoose.model('Profile', profileSchema);
