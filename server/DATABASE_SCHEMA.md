# HealthMate AI - Database Schema Documentation

## Overview
This document describes the complete database schema for HealthMate AI, a healthcare application built with MongoDB. The database is designed to be secure, scalable, and production-ready for a startup-level application.

## Database Technology
- **Database**: MongoDB (NoSQL document database)
- **ODM**: Mongoose (Object Data Modeling for Node.js)
- **Architecture**: Document-based with embedded relationships for performance

## Security Considerations
- All user-specific collections include `userId` field with indexing
- Sensitive data (passwords) are hashed before storage
- Personal health information (PHI) is protected with confidentiality flags
- Data retention policies enforced at the application level
- Two-factor authentication support built into user settings
- Rate limiting on all API endpoints

---

## Collection: Users

**Purpose**: Stores user authentication and account information

**Model File**: `server/models/User.js`

### Schema Structure

```javascript
{
  _id: ObjectId,
  email: String (unique, required, indexed),
  password: String (hashed, required),
  firstName: String,
  lastName: String,
  phoneNumber: String,
  profilePicture: String (URL),
  isEmailVerified: Boolean (default: false),
  isPhoneVerified: Boolean (default: false),
  emailVerificationToken: String,
  phoneVerificationCode: String,
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  googleId: String (for OAuth),
  provider: String (default: 'local'),
  isActive: Boolean (default: true),
  role: String (default: 'user'),
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
- `email` (unique)
- `googleId` (unique)
- `resetPasswordToken`

### Relationships
- One-to-one with Profile
- One-to-many with Symptom, Medicine, Notification, EmergencyContact, HealthHistory, ChatHistory, AIResult, Reminder, Settings

---

## Collection: Profiles

**Purpose**: Stores detailed user profile information including personal details, medical history, and health metrics

**Model File**: `server/models/Profile.js`

### Schema Structure

```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, unique, required, indexed),
  
  personalInfo: {
    firstName: String,
    lastName: String,
    dateOfBirth: Date,
    gender: Enum ['male', 'female', 'other', 'prefer_not_to_say'],
    bloodType: Enum ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'unknown'],
    height: { value: Number, unit: Enum ['cm', 'ft'] },
    weight: { value: Number, unit: Enum ['kg', 'lbs'] },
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
      severity: Enum ['mild', 'moderate', 'severe'],
      reaction: String
    }],
    chronicConditions: [{
      name: String,
      diagnosedDate: Date,
      status: Enum ['active', 'managed', 'resolved'],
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
    language: String (default: 'en'),
    timezone: String (default: 'UTC'),
    units: Enum ['metric', 'imperial']
  },
  
  isProfileComplete: Boolean (default: false),
  completionPercentage: Number (0-100),
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
- `userId` (unique)
- `personalInfo.bloodType`
- `medicalInfo.chronicConditions.status`

### Auto-calculated Fields
- `completionPercentage` - Calculated based on filled personal info fields
- `isProfileComplete` - Set to true when completionPercentage >= 80%

---

## Collection: Symptoms

**Purpose**: Stores symptom check records with AI analysis results

**Model File**: `server/models/Symptom.js`

### Schema Structure

```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, required, indexed),
  
  symptoms: [{
    name: String (required),
    severity: Enum ['mild', 'moderate', 'severe'],
    bodyArea: String,
    duration: String,
    notes: String
  }],
  
  aiAnalysis: {
    possibleConditions: [{
      name: String,
      confidence: Number (0-1),
      severity: String
    }],
    recommendations: [String],
    precautions: [String],
    urgency: Enum ['low', 'medium', 'high', 'emergency']
  },
  
  status: Enum ['analyzing', 'completed', 'archived'],
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
- `userId: 1, createdAt: -1` (compound)

---

## Collection: AI_Results

**Purpose**: Stores detailed AI analysis results for symptom checks and health assessments

**Model File**: `server/models/AIResult.js`

### Schema Structure

```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, required, indexed),
  symptomCheckId: ObjectId (ref: Symptom, indexed),
  
  analysisType: Enum ['symptom_analysis', 'health_risk', 'wellness_score', 'emergency_assessment'],
  
  inputData: {
    symptoms: [{
      name: String,
      severity: String,
      duration: String,
      bodyArea: String
    }],
    additionalContext: String,
    userLocation: {
      type: 'Point',
      coordinates: [Number] // [longitude, latitude]
    }
  },
  
  primaryFindings: [{
    condition: String,
    confidence: Number (0-1),
    severity: Enum ['mild', 'moderate', 'severe', 'critical'],
    urgency: Enum ['low', 'medium', 'high', 'emergency']
  }],
  
  recommendations: [{
    type: Enum ['immediate', 'short_term', 'long_term', 'lifestyle'],
    action: String,
    priority: Enum ['low', 'medium', 'high', 'urgent']
  }],
  
  precautions: [String],
  riskFactors: [{
    factor: String,
    level: Enum ['low', 'medium', 'high'],
    description: String
  }],
  
  suggestedActions: [{
    action: String,
    timeframe: String,
    resources: [String]
  }],
  
  nearbyResources: [{
    type: Enum ['hospital', 'clinic', 'pharmacy', 'emergency_center'],
    name: String,
    distance: Number,
    address: String,
    phone: String,
    isOpen: Boolean
  }],
  
  disclaimer: String,
  confidenceScore: Number (0-100),
  modelVersion: String,
  processingTime: Number,
  
  isFollowedUp: Boolean (default: false),
  userFeedback: {
    helpful: Boolean,
    accuracy: Number,
    comments: String,
    providedAt: Date
  },
  
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
- `userId: 1, createdAt: -1` (compound)
- `symptomCheckId`
- `analysisType: 1, createdAt: -1` (compound)
- `primaryFindings.urgency`

### Geospatial Index
- `inputData.userLocation` (2dsphere)

---

## Collection: Medicines

**Purpose**: Stores medicine reminder schedules and tracking

**Model File**: `server/models/Medicine.js`

### Schema Structure

```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, required, indexed),
  
  name: String (required),
  dosage: String (required),
  type: Enum ['tablet', 'capsule', 'liquid', 'injection', 'inhaler', 'other'],
  frequency: Enum ['daily', 'weekly', 'bi-weekly', 'monthly', 'as-needed'],
  reminderTime: String (required),
  
  quantity: {
    total: Number (default: 0),
    remaining: Number (default: 0),
    unit: String (default: 'pills')
  },
  
  notes: String,
  isActive: Boolean (default: true),
  startDate: Date,
  endDate: Date,
  
  takenHistory: [{
    date: Date (required),
    taken: Boolean (required),
    notes: String
  }],
  
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
- `userId: 1, isActive: 1, reminderTime: 1` (compound)
- `userId: 1, createdAt: -1` (compound)

---

## Collection: Reminders

**Purpose**: Stores general reminders for appointments, health checks, exercises, etc.

**Model File**: `server/models/Reminder.js`

### Schema Structure

```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, required, indexed),
  
  type: Enum ['medicine', 'appointment', 'health_check', 'exercise', 'hydration', 'custom'],
  title: String (required),
  description: String,
  relatedId: ObjectId (dynamic reference),
  
  schedule: {
    frequency: Enum ['once', 'daily', 'weekly', 'bi_weekly', 'monthly', 'yearly', 'custom'],
    startDate: Date (required),
    endDate: Date,
    time: String,
    daysOfWeek: [Enum ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']],
    dayOfMonth: Number,
    customInterval: Number,
    timezone: String (default: 'UTC')
  },
  
  notificationSettings: {
    advanceNotice: Number (default: 15),
    repeatNotification: {
      enabled: Boolean,
      interval: Number,
      maxRepeats: Number
    },
    channels: [Enum ['push', 'email', 'sms', 'in_app']]
  },
  
  status: Enum ['active', 'paused', 'completed', 'cancelled'],
  priority: Enum ['low', 'medium', 'high', 'urgent'],
  
  completionHistory: [{
    scheduledFor: Date,
    completedAt: Date,
    status: Enum ['completed', 'missed', 'skipped', 'delayed'],
    notes: String
  }],
  
  metadata: Object,
  nextOccurrence: Date,
  lastCompleted: Date,
  totalCompletions: Number (default: 0),
  totalMissed: Number (default: 0),
  
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
- `userId: 1, status: 1, nextOccurrence: 1` (compound)
- `userId: 1, type: 1`
- `nextOccurrence: 1, status: 1` (compound)

### Methods
- `calculateNextOccurrence()` - Calculates the next reminder occurrence based on schedule

---

## Collection: Chat_History

**Purpose**: Stores AI chatbot conversation history

**Model File**: `server/models/ChatHistory.js`

### Schema Structure

```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, required, indexed),
  sessionId: String (required, indexed),
  
  title: String (default: 'New Chat'),
  messages: [{
    role: Enum ['user', 'assistant', 'system'],
    content: String (required),
    timestamp: Date,
    metadata: Object
  }],
  
  category: Enum ['general', 'symptoms', 'medicine', 'mental_health', 'nutrition', 'fitness', 'emergency'],
  tags: [String],
  isArchived: Boolean (default: false),
  lastMessageAt: Date,
  
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
- `userId: 1, lastMessageAt: -1` (compound)
- `userId: 1, isArchived: 1, lastMessageAt: -1` (compound)
- `sessionId`

---

## Collection: Medical_Reports (HealthHistory)

**Purpose**: Stores medical records, lab reports, imaging, and other health documents

**Model File**: `server/models/HealthHistory.js`

### Schema Structure

```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, required, indexed),
  
  type: Enum ['checkup', 'lab_report', 'imaging', 'prescription', 'vaccination', 'surgery', 'other'],
  title: String (required),
  description: String,
  
  doctor: {
    name: String,
    specialty: String,
    hospital: String
  },
  
  date: Date (required),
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
  isConfidential: Boolean (default: false),
  
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
- `userId: 1, date: -1` (compound)
- `userId: 1, type: 1, date: -1` (compound)

---

## Collection: Emergency_Contacts

**Purpose**: Stores user's emergency contact information

**Model File**: `server/models/EmergencyContact.js`

### Schema Structure

```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, required, indexed),
  
  name: String (required),
  relation: Enum ['spouse', 'parent', 'sibling', 'child', 'friend', 'doctor', 'other'],
  phone: String (required),
  email: String,
  address: String,
  
  isPrimary: Boolean (default: false),
  priority: Number (default: 0),
  notes: String,
  
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
- `userId: 1, priority: -1` (compound)

### Constraints
- Only one contact per user can have `isPrimary: true`

---

## Collection: Notifications

**Purpose**: Stores notification records for users

**Model File**: `server/models/Notification.js`

### Schema Structure

```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, required, indexed),
  
  type: Enum ['medicine', 'appointment', 'health_tip', 'emergency', 'system', 'chat'],
  title: String (required),
  message: String (required),
  data: Object,
  
  priority: Enum ['low', 'medium', 'high', 'urgent'],
  isRead: Boolean (default: false),
  readAt: Date,
  
  scheduledFor: Date,
  sentAt: Date,
  deliveryStatus: Enum ['pending', 'sent', 'delivered', 'failed'],
  
  channels: [Enum ['push', 'email', 'sms', 'in_app']],
  
  createdAt: Date
}
```

### Indexes
- `userId: 1, isRead: 1, createdAt: -1` (compound)
- `userId: 1, scheduledFor: 1, deliveryStatus: 1` (compound)

---

## Collection: Settings

**Purpose**: Stores user application settings and preferences

**Model File**: `server/models/Settings.js`

### Schema Structure

```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, unique, required, indexed),
  
  notifications: {
    medicineReminders: {
      enabled: Boolean (default: true),
      advanceNotice: Number (default: 15),
      channels: [Enum ['push', 'email', 'sms', 'in_app']]
    },
    appointmentReminders: {
      enabled: Boolean (default: true),
      advanceNotice: Number (default: 60),
      channels: [Enum ['push', 'email', 'sms', 'in_app']]
    },
    healthTips: {
      enabled: Boolean (default: true),
      frequency: Enum ['daily', 'weekly', 'monthly'],
      channels: [Enum ['push', 'email', 'in_app']]
    },
    emergencyAlerts: {
      enabled: Boolean (default: true),
      channels: [Enum ['push', 'sms', 'email', 'in_app']]
    },
    weeklyReports: {
      enabled: Boolean (default: false),
      dayOfWeek: Enum ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'],
      channels: [Enum ['email', 'in_app']]
    },
    quietHours: {
      enabled: Boolean (default: false),
      startTime: String,
      endTime: String,
      timezone: String
    }
  },
  
  privacy: {
    shareDataWithDoctors: Boolean (default: false),
    shareAnonymousData: Boolean (default: false),
    dataRetentionPeriod: Number (default: 365),
    enableTwoFactorAuth: Boolean (default: false)
  },
  
  display: {
    language: Enum ['en', 'es', 'fr', 'de', 'zh', 'ja', 'hi'],
    theme: Enum ['light', 'dark', 'auto'],
    units: Enum ['metric', 'imperial'],
    dateFormat: Enum ['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD'],
    timezone: String
  },
  
  accessibility: {
    fontSize: Enum ['small', 'medium', 'large', 'extra_large'],
    highContrastMode: Boolean (default: false),
    reduceMotion: Boolean (default: false),
    screenReader: Boolean (default: false)
  },
  
  emergency: {
    sosEnabled: Boolean (default: true),
    sosConfirmationRequired: Boolean (default: true),
    autoShareLocation: Boolean (default: true),
    emergencyContactsNotification: Boolean (default: true)
  },
  
  integrations: {
    googleFit: {
      connected: Boolean (default: false),
      lastSync: Date
    },
    appleHealth: {
      connected: Boolean (default: false),
      lastSync: Date
    },
    fitbit: {
      connected: Boolean (default: false),
      lastSync: Date
    }
  },
  
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
- `userId` (unique)

---

## Database Relationships

### Entity Relationship Diagram

```
User (1) ────── (1) Profile
  │
  ├───── (N) Symptoms
  │       └───── (1) AI_Results
  │
  ├───── (N) Medicines
  │
  ├───── (N) Reminders
  │
  ├───── (N) Chat_History
  │
  ├───── (N) HealthHistory (Medical_Reports)
  │
  ├───── (N) Emergency_Contacts
  │
  ├───── (N) Notifications
  │
  ├───── (N) AI_Results
  │
  └───── (1) Settings
```

### Key Relationships
- **User → Profile**: One-to-one (every user has one profile)
- **User → Symptoms**: One-to-many (user can have multiple symptom checks)
- **Symptom → AI_Results**: One-to-one (each symptom check has one AI result)
- **User → Medicines**: One-to-many (user can have multiple medicines)
- **User → Reminders**: One-to-many (user can have multiple reminders)
- **User → Chat_History**: One-to-many (user can have multiple chat sessions)
- **User → HealthHistory**: One-to-many (user can have multiple medical records)
- **User → Emergency_Contacts**: One-to-many (user can have multiple emergency contacts)
- **User → Notifications**: One-to-many (user can receive multiple notifications)
- **User → Settings**: One-to-one (every user has one settings document)

---

## Scalability Considerations

### Indexing Strategy
- All queries are optimized with appropriate indexes
- Compound indexes for common query patterns
- Unique indexes on fields that require uniqueness (email, userId in Profile/Settings)
- Geospatial index for location-based queries

### Data Partitioning
- All user-specific collections include `userId` for potential sharding
- Time-based collections (Notifications, Chat_History) can be partitioned by date ranges

### Caching Strategy
- Frequently accessed user data (Profile, Settings) should be cached
- Notification queue should use Redis for real-time processing
- AI results can be cached for similar symptom patterns

### Backup Strategy
- Daily incremental backups
- Weekly full backups
- Point-in-time recovery enabled
- Backup retention: 30 days

---

## Security Best Practices

### Data Protection
- Passwords are hashed using bcrypt before storage
- Sensitive health information marked with `isConfidential` flag
- Personal identifiable information (PII) encrypted at rest
- Audit logs for all data access

### Access Control
- All API endpoints protected with JWT authentication
- Role-based access control (RBAC) ready for admin roles
- Row-level security using `userId` filtering
- Rate limiting to prevent abuse

### Compliance
- HIPAA-ready data structure
- GDPR-compliant data retention settings
- Data export functionality for user rights
- Account deletion with data cleanup

---

## Performance Optimization

### Query Optimization
- Use projection to limit returned fields
- Implement pagination for large result sets
- Use lean() queries for read-only operations
- Aggregate pipelines for complex analytics

### Connection Pooling
- Default connection pool size: 10
- Max pool size: 50
- Connection timeout: 30 seconds
- Socket timeout: 45 seconds

### Memory Management
- Document size limit: 16MB (MongoDB default)
- Embedded documents for related data (reduce joins)
- GridFS for large file storage (attachments)
- TTL indexes for temporary data

---

## Migration Strategy

### Version Control
- All schema changes tracked in Git
- Migration scripts for breaking changes
- Rollback procedures for each migration
- Staging environment testing before production

### Backward Compatibility
- Old fields deprecated but not removed immediately
- API versioning for breaking changes
- Graceful degradation for missing fields
- Data validation at application level

---

## Monitoring and Maintenance

### Health Checks
- Database connection monitoring
- Query performance tracking
- Index usage statistics
- Disk space monitoring

### Maintenance Tasks
- Index rebuilding (monthly)
- Data cleanup (expired tokens, old notifications)
- Statistics collection (weekly)
- Backup verification (daily)

---

## Future Enhancements

### Planned Features
- Real-time sync with wearables
- Telemedicine integration
- Prescription management
- Insurance claims processing
- Family account support

### Scalability Roadmap
- Read replicas for analytics queries
- Multi-region deployment
- Database sharding for large user base
- Caching layer with Redis Cluster

---

## Conclusion

This database schema provides a solid foundation for HealthMate AI with:
- **Security**: Proper authentication, authorization, and data protection
- **Scalability**: Optimized indexes, sharding-ready, and efficient queries
- **Flexibility**: Extensible schema for future features
- **Performance**: Optimized for common access patterns
- **Compliance**: HIPAA and GDPR considerations built-in

The schema is production-ready and can support a startup-level application with room for growth.
