# HealthMate AI 🏥

<div align="center">

![HealthMate AI](https://img.shields.io/badge/HealthMate-AI-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![React](https://img.shields.io/badge/React-18+-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-6+-green)

**AI-Powered Healthcare Assistant for Personalized Health Management**

[Demo](https://healthmate-ai.vercel.app) • [Documentation](#documentation) • [Deployment](#deployment) • [Contributing](#contributing)

</div>

---

## 🌟 Features

### Core Features
- **🤖 AI Symptom Checker** - Analyze symptoms with AI-powered predictions and recommendations
- **💊 Smart Medicine Reminders** - Personalized medicine timing with AI optimization
- **👨‍⚕️ AI Health Chatbot** - 24/7 AI health assistant for medical queries
- **📊 Health Dashboard** - Comprehensive health metrics and activity tracking
- **📱 Emergency Support** - Quick access to emergency contacts and SOS features
- **📋 Medical History** - Secure storage for medical records and reports
- **🔔 Smart Notifications** - Intelligent reminders for medicines, appointments, and health tips

### AI Features
- **Symptom Analysis** - Possible condition prediction with severity detection
- **Precautions & Recommendations** - AI-generated health guidance
- **Doctor Consultation Suggestions** - When to see a doctor based on symptoms
- **Personalized Medicine Timing** - AI-optimized medication schedules
- **Missed Dose Alerts** - Intelligent guidance for missed medications
- **Daily Health Tips** - Personalized wellness recommendations

### Security & Compliance
- 🔒 JWT-based authentication
- 🔐 Encrypted data storage
- 🛡️ HIPAA-ready architecture
- 📋 GDPR compliance features
- 🚨 Rate limiting and DDoS protection
- 🔑 Secure password hashing

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/healthmate-ai.git
cd healthmate-ai
```

2. **Install dependencies**
```bash
# Frontend
npm install

# Backend
cd server
npm install
```

3. **Configure environment variables**

Create `.env` file in `server/` directory:
```bash
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/healthmate_ai
JWT_SECRET=your_super_secret_jwt_key_here_min_32_characters
JWT_EXPIRE=7d
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
FRONTEND_URL=http://localhost:3000
```

Create `.env` file in root directory:
```bash
VITE_API_URL=http://localhost:5000
```

4. **Start the application**

Terminal 1 - Backend:
```bash
cd server
npm run dev
```

Terminal 2 - Frontend:
```bash
npm run dev
```

5. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Health: http://localhost:5000/api/health

---

## 📁 Project Structure

```
healthmate-ai/
├── src/                          # Frontend React application
│   ├── components/              # Reusable UI components
│   ├── contexts/                # React contexts (Auth, etc.)
│   ├── screens/                 # Page components
│   │   ├── HomeDashboard.tsx
│   │   ├── SymptomChecker.tsx
│   │   ├── AIChatbot.tsx
│   │   ├── MedicineReminder.tsx
│   │   ├── Profile.tsx
│   │   ├── History.tsx
│   │   └── Emergency.tsx
│   ├── App.tsx                  # Main app component
│   └── main.tsx                 # Entry point
├── server/                       # Backend Express application
│   ├── config/                  # Configuration files
│   ├── middleware/              # Custom middleware
│   ├── models/                  # Mongoose models
│   │   ├── User.js
│   │   ├── Profile.js
│   │   ├── Symptom.js
│   │   ├── AIResult.js
│   │   ├── Medicine.js
│   │   ├── Reminder.js
│   │   ├── ChatHistory.js
│   │   ├── HealthHistory.js
│   │   ├── EmergencyContact.js
│   │   ├── Notification.js
│   │   └── Settings.js
│   ├── routes/                  # API routes
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   ├── symptom.routes.js
│   │   ├── medicine.routes.js
│   │   ├── notification.routes.js
│   │   ├── emergencyContact.routes.js
│   │   ├── healthHistory.routes.js
│   │   ├── chatHistory.routes.js
│   │   └── ai.routes.js
│   ├── services/                # Business logic services
│   │   ├── email.service.js
│   │   ├── aiResponse.service.js
│   │   ├── notification.service.js
│   │   └── sentry.service.js
│   ├── index.js                 # Server entry point
│   └── package.json
├── .github/workflows/           # CI/CD pipelines
├── public/                      # Static assets
├── DATABASE_SCHEMA.md           # Database documentation
├── DEPLOYMENT.md                # Deployment guide
├── PERFORMANCE.md               # Performance optimization
├── SECURITY.md                  # Security hardening
└── README.md                    # This file
```

---

## 🛠️ Technologies

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **React Router DOM** - Routing

### Backend
- **Node.js 18** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Passport** - Authentication middleware
- **Nodemailer** - Email service
- **Helmet** - Security headers
- **Rate Limit** - DDoS protection
- **Sentry** - Error monitoring

### DevOps
- **Docker** - Containerization
- **GitHub Actions** - CI/CD
- **Vercel** - Frontend hosting
- **Render** - Backend hosting
- **MongoDB Atlas** - Database hosting

---

## 📊 Database Schema

The application uses MongoDB with the following collections:

- **Users** - User accounts and authentication
- **Profiles** - User profiles with medical history
- **Symptoms** - Symptom check records
- **AI_Results** - AI analysis results
- **Medicines** - Medicine reminders
- **Reminders** - General reminders
- **Chat_History** - AI chatbot conversations
- **HealthHistory** - Medical records and reports
- **Emergency_Contacts** - Emergency contact information
- **Notifications** - Notification records
- **Settings** - User preferences and settings

For detailed schema documentation, see [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md)

---

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/google` - Google OAuth
- `POST /api/auth/forgot-password` - Password reset request
- `POST /api/auth/reset-password` - Password reset
- `POST /api/auth/verify-otp` - OTP verification

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

### Symptoms
- `POST /api/symptom` - Create symptom check
- `GET /api/symptom` - Get symptom history
- `GET /api/symptom/:id` - Get specific symptom check
- `DELETE /api/symptom/:id` - Delete symptom check

### AI
- `POST /api/ai/analyze-symptoms` - Analyze symptoms with AI
- `POST /api/ai/chat` - AI chatbot response
- `GET /api/ai/health-tip` - Get daily health tip
- `POST /api/ai/medicine-guidance` - Get medicine guidance
- `POST /api/ai/optimal-medicine-time` - Get optimal medicine timing
- `POST /api/ai/missed-dose-analysis` - Analyze missed dose
- `POST /api/ai/doctor-consultation` - Get doctor consultation suggestion

### Medicines
- `POST /api/medicine` - Add medicine
- `GET /api/medicine` - Get medicines
- `GET /api/medicine/today` - Get today's medicines
- `PUT /api/medicine/:id/take` - Mark medicine as taken
- `DELETE /api/medicine/:id` - Delete medicine

### Notifications
- `GET /api/notification` - Get notifications
- `GET /api/notification/unread` - Get unread notifications
- `PUT /api/notification/:id/read` - Mark as read
- `PUT /api/notification/read-all` - Mark all as read

### Emergency Contacts
- `POST /api/emergency-contact` - Add emergency contact
- `GET /api/emergency-contact` - Get emergency contacts
- `PUT /api/emergency-contact/:id/primary` - Set primary contact
- `DELETE /api/emergency-contact/:id` - Delete contact

### Health History
- `POST /api/health-history` - Add health record
- `GET /api/health-history` - Get health history
- `GET /api/health-history/summary` - Get health summary
- `DELETE /api/health-history/:id` - Delete record

### Chat History
- `POST /api/chat/session` - Create chat session
- `GET /api/chat/sessions` - Get chat sessions
- `POST /api/chat/message` - Add message
- `DELETE /api/chat/session/:id` - Delete session

---

## 🧪 Testing

```bash
# Run tests
npm test

# Run with coverage
npm run test:coverage

# Run linter
npm run lint
```

---

## 🚀 Deployment

### Quick Deploy to Vercel (Frontend)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/healthmate-ai)

### Quick Deploy to Render (Backend)

1. Connect your GitHub repository to Render
2. Create a new Web Service
3. Set root directory to `server`
4. Set build command to `npm install`
5. Set start command to `node index.js`
6. Add environment variables
7. Deploy

For detailed deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md)

---

## 📈 Performance

- **Lighthouse Score**: 90+
- **First Contentful Paint**: < 1.8s
- **Time to Interactive**: < 3.8s
- **API Response Time**: < 200ms (p95)

For performance optimization guide, see [PERFORMANCE.md](PERFORMANCE.md)

---

## 🔒 Security

- **Helmet.js** - Security headers
- **Rate Limiting** - DDoS protection
- **Input Validation** - Express-validator
- **Password Hashing** - bcrypt
- **JWT Authentication** - Secure token-based auth
- **CORS** - Cross-origin resource sharing
- **Environment Variables** - Secret management

For security hardening guide, see [SECURITY.md](SECURITY.md)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow the existing code style
- Write tests for new features
- Update documentation
- Ensure all tests pass
- No console.log in production code

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

- **Jayanth Kolli** - Lead Developer

---

## 🙏 Acknowledgments

- [Lucide Icons](https://lucide.dev/) - Beautiful icon library
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [MongoDB](https://www.mongodb.com/) - Database
- [Vercel](https://vercel.com/) - Hosting platform

---

## 📞 Support

For support, email support@healthmate.ai or open an issue on GitHub.

---

## 🌐 Live Demo

Check out the live demo: [https://healthmate-ai.vercel.app](https://healthmate-ai.vercel.app)

---

## 📱 Screenshots

### Home Dashboard
![Home Dashboard](docs/screenshots/dashboard.png)

### Symptom Checker
![Symptom Checker](docs/screenshots/symptom-checker.png)

### AI Chatbot
![AI Chatbot](docs/screenshots/chatbot.png)

### Medicine Reminders
![Medicine Reminders](docs/screenshots/medicine-reminders.png)

---

## 🔮 Roadmap

### Phase 1 (Completed)
- ✅ User authentication
- ✅ Symptom checker
- ✅ AI chatbot
- ✅ Medicine reminders
- ✅ Emergency support
- ✅ Health history

### Phase 2 (In Progress)
- 🔄 Production deployment
- 🔄 Performance optimization
- 🔄 Security hardening
- 🔄 Error monitoring

### Phase 3 (Planned)
- 📋 Telemedicine integration
- 📋 Wearable device sync
- 📋 Prescription management
- 📋 Insurance claims
- 📋 Family accounts
- 📋 Multi-language support

---

## ⭐ Star History

[![Star History Chart](https://api.star-history.com/svg?repos=yourusername/healthmate-ai&type=Date)](https://star-history.com/#yourusername/healthmate-ai&Date)

---

## 📊 Stats

![GitHub Issues](https://img.shields.io/github/issues/yourusername/healthmate-ai)
![GitHub Pull Requests](https://img.shields.io/github/issues-pr/yourusername/healthmate-ai)
![GitHub Stars](https://img.shields.io/github/stars/yourusername/healthmate-ai)
![GitHub Forks](https://img.shields.io/github/forks/yourusername/healthmate-ai)

---

**Built with ❤️ for better healthcare**
