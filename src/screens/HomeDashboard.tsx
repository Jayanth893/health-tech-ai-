import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Stethoscope, 
  Bot, 
  Pill, 
  Phone, 
  ChevronRight, 
  Clock,
  Activity,
  Heart,
  Thermometer,
  TrendingUp,
  Calendar,
  Bell,
  Sparkles,
  Shield,
  Zap,
  ChevronLeft,
  X,
  CheckCircle2,
  AlertCircle,
  Info,
  Lightbulb
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Card from '../components/Card'
import Button from '../components/Button'

// Types
interface Notification {
  id: string
  type: 'info' | 'success' | 'warning' | 'alert'
  title: string
  message: string
  time: string
  read: boolean
}

interface Medicine {
  id: string
  name: string
  time: string
  taken: boolean
  dosage: string
}


const quickActions = [
  { icon: Stethoscope, label: 'Check\nSymptoms', color: 'bg-blue-500', path: '/symptom-checker' },
  { icon: Bot, label: 'AI\nAssistant', color: 'bg-medical-primary', path: '/chatbot' },
  { icon: Pill, label: 'Medicine\nReminders', color: 'bg-medical-secondary', path: '/medicine' },
  { icon: Phone, label: 'Emergency\nSupport', color: 'bg-red-500', path: '/emergency' },
]

const healthStats = [
  { label: 'Heart Rate', value: '72', unit: 'bpm', icon: Heart, color: 'text-red-500', bg: 'bg-red-50' },
  { label: 'Temperature', value: '98.6', unit: '°F', icon: Thermometer, color: 'text-orange-500', bg: 'bg-orange-50' },
  { label: 'Activity', value: '8,432', unit: 'steps', icon: Activity, color: 'text-medical-secondary', bg: 'bg-green-50' },
]

const recentHistory = [
  { type: 'symptom', title: 'Headache & Fever', date: 'Today, 9:30 AM', status: 'Mild' },
  { type: 'medicine', title: 'Paracetamol 500mg', date: 'Today, 8:00 AM', status: 'Taken' },
]

const upcomingMedicines: Medicine[] = [
  { id: '1', name: 'Vitamin D3', dosage: '1000 IU', time: '2:00 PM', taken: false },
  { id: '2', name: 'Blood Pressure Med', dosage: '5mg', time: '8:00 PM', taken: false },
  { id: '3', name: 'Omega-3', dosage: '1000mg', time: '9:00 PM', taken: true },
]

const initialNotifications: Notification[] = [
  { id: '1', type: 'success', title: 'Medicine Taken', message: 'You took Vitamin D at 2:00 PM', time: '2:05 PM', read: false },
  { id: '2', type: 'info', title: 'Health Tip', message: 'Drink 8 glasses of water today for better hydration', time: '10:00 AM', read: false },
  { id: '3', type: 'warning', title: 'Upcoming Dose', message: 'Blood Pressure medicine due in 30 minutes', time: '7:30 PM', read: true },
  { id: '4', type: 'alert', title: 'Emergency Contact', message: 'Dr. Smith updated your prescription', time: 'Yesterday', read: true },
]

// Get smart greeting based on time
const getGreeting = () => {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good Morning'
  if (hour < 17) return 'Good Afternoon'
  if (hour < 21) return 'Good Evening'
  return 'Good Night'
}

// Get user initials
const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

export default function HomeDashboard() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [unreadCount, setUnreadCount] = useState(initialNotifications.filter(n => !n.read).length)
  const [medicines, setMedicines] = useState(upcomingMedicines)
  const [healthScore] = useState(85)
  const [dailyHealthTip, setDailyHealthTip] = useState('')

  // Fetch daily health tip from AI backend
  useEffect(() => {
    const fetchHealthTip = async () => {
      try {
        const token = localStorage.getItem('token')
        const response = await fetch('http://localhost:5000/api/ai/health-tip', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })
        const data = await response.json()
        if (data.success) {
          setDailyHealthTip(data.data.tip)
        }
      } catch (error) {
        console.error('Error fetching health tip:', error)
        setDailyHealthTip('💧 Drink at least 8 glasses of water today to stay hydrated.')
      }
    }
    fetchHealthTip()
  }, [])

  const handleTakeMedicine = (id: string) => {
    setMedicines((prev: Medicine[]) => prev.map((m: Medicine) => 
      m.id === id ? { ...m, taken: true } : m
    ))
  }

  const handleDismissNotification = (id: string) => {
    setNotifications((prev: Notification[]) => prev.map(n => n.id === id ? { ...n, read: true } : n))
    setUnreadCount((prev: number) => Math.max(0, prev - 1))
  }

  const handleMarkAllRead = () => {
    setNotifications((prev: Notification[]) => prev.map(n => ({ ...n, read: true })))
    setUnreadCount(0)
  }

  const userName = user?.name || 'Guest'
  const userInitials = user?.name ? getInitials(user.name) : 'G'

  return (
    <div className="min-h-screen bg-slate-50 pb-24 relative">
      {/* Header */}
      <header className="bg-white px-4 pt-12 pb-4 safe-area-top shadow-sm">
        <div className="flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <p className="text-slate-500 text-sm">{getGreeting()},</p>
            <h1 className="text-xl font-bold text-slate-800">{userName.split(' ')[0]}</h1>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            {/* Notification Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowNotifications(true)}
              className="relative w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center"
            >
              <Bell className="w-5 h-5 text-slate-600" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </motion.button>
            
            {/* Profile Avatar */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/profile')}
              className="w-12 h-12 bg-gradient-to-br from-medical-primary to-medical-accent rounded-full flex items-center justify-center shadow-lg"
            >
              <span className="text-white font-semibold">{userInitials}</span>
            </motion.button>
          </motion.div>
        </div>
      </header>

      <div className="px-4 py-4 lg:px-8 lg:py-8 space-y-5 lg:space-y-6">
        {/* Desktop: Two Column Layout */}
        <div className="lg:grid lg:grid-cols-3 lg:gap-6">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-5 lg:space-y-6">
            {/* Daily Health Tip Card */}
            {dailyHealthTip && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
              >
                <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center shrink-0">
                      <Lightbulb className="w-5 h-5 text-amber-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-amber-800 mb-1">Daily Health Tip</p>
                      <p className="text-sm text-amber-700">{dailyHealthTip}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* AI Health Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-gradient-to-br from-medical-primary via-medical-accent to-medical-secondary text-white overflow-hidden relative">
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-5 h-5" />
                    <span className="font-medium text-white/90">AI Health Status</span>
                  </div>
                  <p className="text-white/80 text-sm mb-4">
                    Based on your recent activity and vitals
                  </p>
                  <div className="flex items-center gap-6">
                    <div>
                      <div className="flex items-baseline gap-1">
                        <p className="text-3xl font-bold">{healthScore}</p>
                        <span className="text-lg">%</span>
                      </div>
                      <p className="text-white/70 text-xs">Health Score</p>
                    </div>
                    <div className="h-12 w-px bg-white/30" />
                    <div>
                      <p className="text-lg font-semibold">7h 30m</p>
                      <p className="text-white/70 text-xs">Avg Sleep</p>
                    </div>
                    <div className="h-12 w-px bg-white/30" />
                    <div>
                      <p className="text-lg font-semibold">2.5L</p>
                      <p className="text-white/70 text-xs">Water Today</p>
                    </div>
                  </div>
                </div>
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center"
                >
                  <TrendingUp className="w-8 h-8" />
                </motion.div>
              </div>
              
              {/* Progress bar */}
              <div className="mt-4">
                <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${healthScore}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-white rounded-full"
                  />
                </div>
                <p className="text-white/60 text-xs mt-2">
                  {healthScore >= 80 ? 'Excellent! Keep maintaining your health routine.' : 'Good progress. Focus on sleep and hydration.'}
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="font-semibold text-slate-800 mb-3 text-sm">Quick Actions</h3>
          <div className="grid grid-cols-4 gap-3">
            {quickActions.map((action, index) => (
              <motion.button
                key={action.label}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(action.path)}
                className="flex flex-col items-center gap-2 group"
              >
                <div className={`w-14 h-14 ${action.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs font-medium text-slate-600 text-center whitespace-pre-line leading-tight">
                  {action.label}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Health Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="font-semibold text-slate-800 mb-3 text-sm">Today's Vitals</h3>
          <div className="grid grid-cols-3 gap-3">
            {healthStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="text-center p-3 hover:shadow-md transition-shadow cursor-pointer">
                  <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <p className="text-xl font-bold text-slate-800">{stat.value}</p>
                  <p className="text-xs text-slate-500">{stat.unit}</p>
                  <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Medicine Reminders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-slate-800">Today's Medicines</h3>
              <span className="px-2 py-0.5 bg-medical-primary/10 text-medical-primary text-xs font-medium rounded-full">
                {medicines.filter(m => !m.taken).length} pending
              </span>
            </div>
            <button 
              onClick={() => navigate('/medicine')}
              className="text-medical-primary text-sm font-medium flex items-center gap-1 hover:underline"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2">
            {medicines.map((medicine: Medicine, index: number) => (
              <motion.div
                key={medicine.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <Card className={`flex items-center justify-between p-3 transition-all ${medicine.taken ? 'bg-slate-50' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${medicine.taken ? 'bg-medical-green-100 text-medical-success' : 'bg-medical-green-100 text-medical-secondary'}`}>
                      {medicine.taken ? <CheckCircle2 className="w-5 h-5" /> : <Pill className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className={`font-medium ${medicine.taken ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                        {medicine.name}
                      </p>
                      <div className="flex items-center gap-2 text-slate-400 text-xs">
                        <Clock className="w-3 h-3" />
                        {medicine.time}
                        <span className="w-1 h-1 bg-slate-300 rounded-full" />
                        {medicine.dosage}
                      </div>
                    </div>
                  </div>
                  {!medicine.taken ? (
                    <motion.button 
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleTakeMedicine(medicine.id)}
                      className="px-4 py-2 bg-medical-primary text-white text-sm font-medium rounded-xl hover:bg-medical-primary/90 transition-colors"
                    >
                      Take
                    </motion.button>
                  ) : (
                    <span className="text-medical-success text-sm font-medium">Taken</span>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-slate-800">Recent Activity</h3>
            <button 
              onClick={() => navigate('/history')}
              className="text-medical-primary text-sm font-medium flex items-center gap-1 hover:underline"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2">
            {recentHistory.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Card className="flex items-center gap-3 p-3 hover:shadow-md transition-shadow cursor-pointer">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    item.type === 'symptom' ? 'bg-blue-100 text-blue-600' : 
                    item.type === 'emergency' ? 'bg-red-100 text-red-600' :
                    'bg-medical-green-100 text-medical-secondary'
                  }`}>
                    {item.type === 'symptom' ? <Stethoscope className="w-5 h-5" /> : 
                     item.type === 'emergency' ? <Phone className="w-5 h-5" /> :
                     <Pill className="w-5 h-5" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-800">{item.title}</p>
                    <div className="flex items-center gap-1 text-slate-400 text-xs">
                      <Calendar className="w-3 h-3" />
                      {item.date}
                    </div>
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    item.status === 'Taken' ? 'bg-medical-green-100 text-medical-green-700' : 
                    item.status === 'Resolved' ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {item.status}
                  </span>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI Assistant Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="bg-gradient-to-r from-slate-800 to-slate-900 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-medical-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Bot className="w-5 h-5 text-medical-primary" />
                  <span className="font-medium">AI Health Assistant</span>
                </div>
                <p className="text-slate-400 text-sm mb-3">
                  Ask health questions, get personalized advice
                </p>
                <Button 
                  variant="primary" 
                  size="sm" 
                  onClick={() => navigate('/chatbot')}
                  className="bg-medical-primary hover:bg-medical-primary/90"
                >
                  <Zap className="w-4 h-4 mr-1" />
                  Chat Now
                </Button>
              </div>
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-medical-primary" />
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Emergency Quick Access */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/emergency')}
            className="w-full"
          >
            <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white border-0">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold">Emergency Support</p>
                  <p className="text-white/80 text-sm">Quick access to emergency contacts & hospitals</p>
                </div>
                <ChevronRight className="w-5 h-5" />
              </div>
            </Card>
          </motion.button>
        </motion.div>
          </div>
          
          {/* Right Column - Sidebar Widgets for Desktop */}
          <div className="hidden lg:block lg:col-span-1 space-y-6">
            {/* Desktop: Quick Stats Widget */}
            <Card className="bg-white p-4">
              <h3 className="font-semibold text-slate-800 mb-4">Weekly Overview</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Symptoms Checked</span>
                  <span className="font-medium text-slate-800">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Medicines Taken</span>
                  <span className="font-medium text-slate-800">28/30</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">AI Consultations</span>
                  <span className="font-medium text-slate-800">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Health Score</span>
                  <span className="font-medium text-medical-primary">85%</span>
                </div>
              </div>
            </Card>
            
            {/* Desktop: Upcoming Appointments */}
            <Card className="bg-white p-4">
              <h3 className="font-semibold text-slate-800 mb-4">Upcoming</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-medical-blue-50 rounded-lg flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-medical-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-800 text-sm">Dr. Smith Checkup</p>
                    <p className="text-xs text-slate-500">Tomorrow, 10:00 AM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center shrink-0">
                    <Pill className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-800 text-sm">Refill Prescription</p>
                    <p className="text-xs text-slate-500">In 3 days</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Notifications Panel */}
      <AnimatePresence>
        {showNotifications && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNotifications(false)}
              className="fixed inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white z-50 shadow-2xl"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => setShowNotifications(false)}
                      className="p-2 hover:bg-slate-100 rounded-lg"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <h2 className="text-lg font-bold text-slate-800">Notifications</h2>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 bg-medical-primary text-white text-xs font-medium rounded-full">
                        {unreadCount}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={handleMarkAllRead}
                    className="text-medical-primary text-sm font-medium hover:underline"
                  >
                    Mark all read
                  </button>
                </div>

                {/* Notification List */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {notifications.map((notification, index) => (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Card className={`p-3 ${!notification.read ? 'bg-medical-blue-50 border-medical-primary/20' : ''}`}>
                        <div className="flex gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            notification.type === 'success' ? 'bg-green-100 text-green-600' :
                            notification.type === 'warning' ? 'bg-amber-100 text-amber-600' :
                            notification.type === 'alert' ? 'bg-red-100 text-red-600' :
                            'bg-blue-100 text-blue-600'
                          }`}>
                            {notification.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> :
                             notification.type === 'warning' ? <AlertCircle className="w-5 h-5" /> :
                             notification.type === 'alert' ? <Shield className="w-5 h-5" /> :
                             <Info className="w-5 h-5" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-medium text-slate-800 text-sm">{notification.title}</p>
                              <button 
                                onClick={() => handleDismissNotification(notification.id)}
                                className="text-slate-400 hover:text-slate-600"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-slate-500 text-sm mt-1">{notification.message}</p>
                            <p className="text-slate-400 text-xs mt-2">{notification.time}</p>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Footer */}
                <div className="p-4 border-t">
                  <Button 
                    variant="outline" 
                    fullWidth 
                    onClick={() => navigate('/settings')}
                  >
                    Notification Settings
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
