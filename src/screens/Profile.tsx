import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronRight, 
  FileText, 
  Bell, 
  Shield, 
  Heart,
  Activity,
  Phone,
  LogOut,
  Edit3,
  Mail,
  Calendar,
  Droplets,
  Ruler,
  Weight,
  Plus,
  X,
  Save,
  Upload,
  Download,
  CheckCircle2
} from 'lucide-react'
import Header from '../components/Header'
import Card from '../components/Card'
import Button from '../components/Button'

const menuItems = [
  { icon: FileText, label: 'Medical History', color: 'bg-blue-500', path: '/history' },
  { icon: Bell, label: 'Notification Settings', color: 'bg-purple-500', action: 'notifications' },
  { icon: Shield, label: 'Privacy & Security', color: 'bg-green-500', path: '/settings' },
  { icon: Phone, label: 'Emergency Contacts', color: 'bg-red-500', action: 'emergency' },
]

export default function Profile() {
  const navigate = useNavigate()
  const [showEditModal, setShowEditModal] = useState(false)
  const [showEmergencyModal, setShowEmergencyModal] = useState(false)
  const [showNotificationModal, setShowNotificationModal] = useState(false)
  const [showSavedReports, setShowSavedReports] = useState(false)
  
  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1 234 567 8900',
    bloodType: 'O+',
    height: '175',
    weight: '72',
    age: '28',
    address: '123 Health Street, Medical City'
  })
  
  const [emergencyContacts, setEmergencyContacts] = useState([
    { id: 1, name: 'Jane Doe', relation: 'Spouse', phone: '+1 234 567 8901' },
    { id: 2, name: 'Dr. Smith', relation: 'Primary Doctor', phone: '+1 234 567 8902' }
  ])
  
  const [notifications, setNotifications] = useState({
    medicineReminders: true,
    appointmentReminders: true,
    healthTips: true,
    emergencyAlerts: true,
    weeklyReports: false
  })
  
  const savedReports = [
    { id: 1, title: 'Annual Checkup 2024', date: 'Jan 15, 2024', type: 'Checkup' },
    { id: 2, title: 'Blood Test Results', date: 'Dec 20, 2023', type: 'Lab Report' },
    { id: 3, title: 'X-Ray - Chest', date: 'Nov 10, 2023', type: 'Imaging' }
  ]
  
  const medicalConditions = [
    'No known allergies',
    'No chronic conditions'
  ]

  const handleSaveProfile = () => {
    setShowEditModal(false)
    // Save to localStorage
    localStorage.setItem('healthmate_profile', JSON.stringify(profileData))
  }
  
  const handleAddEmergencyContact = () => {
    const newContact = {
      id: Date.now(),
      name: 'New Contact',
      relation: 'Other',
      phone: ''
    }
    setEmergencyContacts([...emergencyContacts, newContact])
  }
  
  const handleDeleteEmergencyContact = (id: number) => {
    setEmergencyContacts(emergencyContacts.filter(c => c.id !== id))
  }
  
  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <Header title="Profile" showSettings />

      <div className="px-4 py-4 space-y-4">
        {/* Profile Card */}
        <Card className="bg-gradient-to-br from-medical-primary to-medical-accent text-white">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-3xl font-bold">{profileData.name.split(' ').map(n => n[0]).join('')}</span>
              </div>
              <button 
                onClick={() => setShowEditModal(true)}
                className="absolute bottom-0 right-0 w-7 h-7 bg-white rounded-full flex items-center justify-center text-medical-primary shadow-lg"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold">{profileData.name}</h2>
              <p className="text-white/80 text-sm flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {profileData.email}
              </p>
              <p className="text-white/70 text-xs mt-1">Member since Jan 2024</p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-white/20 grid grid-cols-4 gap-4">
            <motion.div className="text-center">
              <Droplets className="w-5 h-5 mx-auto mb-1 text-white/70" />
              <p className="text-lg font-bold">{profileData.bloodType}</p>
              <p className="text-xs text-white/70">Blood Type</p>
            </motion.div>
            <motion.div className="text-center">
              <Ruler className="w-5 h-5 mx-auto mb-1 text-white/70" />
              <p className="text-lg font-bold">{profileData.height}cm</p>
              <p className="text-xs text-white/70">Height</p>
            </motion.div>
            <motion.div className="text-center">
              <Weight className="w-5 h-5 mx-auto mb-1 text-white/70" />
              <p className="text-lg font-bold">{profileData.weight}kg</p>
              <p className="text-xs text-white/70">Weight</p>
            </motion.div>
            <motion.div className="text-center">
              <Calendar className="w-5 h-5 mx-auto mb-1 text-white/70" />
              <p className="text-lg font-bold">{profileData.age}</p>
              <p className="text-xs text-white/70">Age</p>
            </motion.div>
          </div>
        </Card>

        {/* Health Overview */}
        <Card>
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-medical-primary" />
            Health Overview
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">BMI</span>
              <span className="text-sm font-medium text-slate-800">23.5 (Normal)</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full w-[70%] bg-medical-secondary rounded-full" />
            </div>
            
            <div className="flex items-center justify-between mt-4">
              <span className="text-sm text-slate-600">Health Score</span>
              <span className="text-sm font-medium text-medical-green-700">85/100</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full w-[85%] bg-medical-primary rounded-full" />
            </div>
          </div>
        </Card>

        {/* Medical Conditions */}
        <Card>
          <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500" />
            Medical Conditions
          </h3>
          <div className="flex flex-wrap gap-2">
            {medicalConditions.map((condition) => (
              <span 
                key={condition}
                className="px-3 py-1.5 bg-medical-green-100 text-medical-green-700 rounded-full text-sm"
              >
                {condition}
              </span>
            ))}
          </div>
        </Card>

        {/* Saved Reports */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-500" />
              Saved Reports
            </h3>
            <button 
              onClick={() => setShowSavedReports(!showSavedReports)}
              className="text-sm text-medical-primary"
            >
              {showSavedReports ? 'Hide' : 'View All'}
            </button>
          </div>
          
          <AnimatePresence>
            {showSavedReports ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-2"
              >
                {savedReports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-blue-500" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-800">{report.title}</p>
                        <p className="text-xs text-slate-500">{report.date} • {report.type}</p>
                      </div>
                    </div>
                    <button className="text-slate-400 hover:text-medical-primary">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <Button variant="outline" size="sm" fullWidth className="mt-2">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload New Report
                </Button>
              </motion.div>
            ) : (
              <p className="text-sm text-slate-500">{savedReports.length} reports saved</p>
            )}
          </AnimatePresence>
        </Card>

        {/* Menu Items */}
        <div className="space-y-2">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card 
                onClick={() => {
                  if (item.action === 'notifications') setShowNotificationModal(true)
                  else if (item.action === 'emergency') setShowEmergencyModal(true)
                  else if (item.path) navigate(item.path)
                }}
                className="flex items-center justify-between py-3 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-medium text-slate-800">{item.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 py-4 text-red-500 font-medium hover:bg-red-50 rounded-xl transition-colors">
          <LogOut className="w-5 h-5" />
          Log Out
        </button>

        <p className="text-center text-xs text-slate-400">
          HealthMate AI v1.0.0
        </p>
      </div>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {showEditModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowEditModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800">Edit Profile</h3>
                <button onClick={() => setShowEditModal(false)}>
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">Full Name</label>
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={e => setProfileData({...profileData, name: e.target.value})}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary/20"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">Email</label>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={e => setProfileData({...profileData, email: e.target.value})}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary/20"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">Phone</label>
                  <input
                    type="tel"
                    value={profileData.phone}
                    onChange={e => setProfileData({...profileData, phone: e.target.value})}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary/20"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-2 block">Blood Type</label>
                    <input
                      type="text"
                      value={profileData.bloodType}
                      onChange={e => setProfileData({...profileData, bloodType: e.target.value})}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary/20"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-2 block">Age</label>
                    <input
                      type="number"
                      value={profileData.age}
                      onChange={e => setProfileData({...profileData, age: e.target.value})}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary/20"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-2 block">Height (cm)</label>
                    <input
                      type="number"
                      value={profileData.height}
                      onChange={e => setProfileData({...profileData, height: e.target.value})}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary/20"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-2 block">Weight (kg)</label>
                    <input
                      type="number"
                      value={profileData.weight}
                      onChange={e => setProfileData({...profileData, weight: e.target.value})}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary/20"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">Address</label>
                  <input
                    type="text"
                    value={profileData.address}
                    onChange={e => setProfileData({...profileData, address: e.target.value})}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary/20"
                  />
                </div>
                
                <Button fullWidth onClick={handleSaveProfile}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Emergency Contacts Modal */}
      <AnimatePresence>
        {showEmergencyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowEmergencyModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800">Emergency Contacts</h3>
                <button onClick={() => setShowEmergencyModal(false)}>
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>
              
              <div className="space-y-3">
                {emergencyContacts.map((contact) => (
                  <div key={contact.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <Phone className="w-5 h-5 text-red-500" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-800">{contact.name}</p>
                      <p className="text-xs text-slate-500">{contact.relation} • {contact.phone}</p>
                    </div>
                    <button 
                      onClick={() => handleDeleteEmergencyContact(contact.id)}
                      className="text-slate-400 hover:text-red-500"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                
                <Button variant="outline" fullWidth onClick={handleAddEmergencyContact}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Emergency Contact
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notification Settings Modal */}
      <AnimatePresence>
        {showNotificationModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowNotificationModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800">Notification Settings</h3>
                <button onClick={() => setShowNotificationModal(false)}>
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>
              
              <div className="space-y-4">
                {Object.entries(notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-800 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </p>
                      <p className="text-xs text-slate-500">
                        {key === 'medicineReminders' && 'Get notified when it\'s time to take your medicine'}
                        {key === 'appointmentReminders' && 'Reminders for upcoming appointments'}
                        {key === 'healthTips' && 'Daily health tips and wellness advice'}
                        {key === 'emergencyAlerts' && 'Critical health emergency notifications'}
                        {key === 'weeklyReports' && 'Weekly health summary reports'}
                      </p>
                    </div>
                    <button
                      onClick={() => setNotifications({...notifications, [key]: !value})}
                      className={`w-12 h-7 rounded-full transition-colors ${
                        value ? 'bg-medical-primary' : 'bg-slate-300'
                      }`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                        value ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>
                ))}
                
                <Button fullWidth onClick={() => setShowNotificationModal(false)}>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Save Settings
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
