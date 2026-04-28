import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Moon, 
  Globe, 
  Bell, 
  Shield, 
  FileText, 
  HelpCircle, 
  ChevronRight,
  Smartphone,
  Mail,
  LogOut,
  Info,
  Check
} from 'lucide-react'
import Header from '../components/Header'
import Card from '../components/Card'

const languages = ['English', 'Spanish', 'French', 'German', 'Chinese']

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState({
    medicine: true,
    healthTips: true,
    emergency: true,
    updates: false,
  })
  const [selectedLanguage, setSelectedLanguage] = useState('English')
  const [showLanguageModal, setShowLanguageModal] = useState(false)

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <Header title="Settings" />

      <div className="px-4 py-4 space-y-4">
        {/* Appearance */}
        <div>
          <h3 className="font-semibold text-slate-800 mb-3 text-sm uppercase tracking-wide">Appearance</h3>
          <Card className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                <Moon className="w-5 h-5 text-slate-600" />
              </div>
              <span className="font-medium text-slate-800">Dark Mode</span>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                darkMode ? 'bg-medical-primary' : 'bg-slate-300'
              }`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                darkMode ? 'left-7' : 'left-1'
              }`} />
            </button>
          </Card>
        </div>

        {/* Language */}
        <div>
          <h3 className="font-semibold text-slate-800 mb-3 text-sm uppercase tracking-wide">Language</h3>
          <Card 
            onClick={() => setShowLanguageModal(true)}
            className="flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Globe className="w-5 h-5 text-blue-600" />
              </div>
              <span className="font-medium text-slate-800">Language</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-500">{selectedLanguage}</span>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>
          </Card>
        </div>

        {/* Notifications */}
        <div>
          <h3 className="font-semibold text-slate-800 mb-3 text-sm uppercase tracking-wide">Notifications</h3>
          <Card className="space-y-4">
            {[
              { key: 'medicine', label: 'Medicine Reminders', icon: Smartphone, desc: 'Daily medication alerts' },
              { key: 'healthTips', label: 'Health Tips', icon: Info, desc: 'Daily wellness suggestions' },
              { key: 'emergency', label: 'Emergency Alerts', icon: Shield, desc: 'Important safety notifications' },
              { key: 'updates', label: 'App Updates', icon: Mail, desc: 'New features and improvements' },
            ].map(({ key, label, icon: Icon, desc }) => (
              <div key={key} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                    <Icon className="w-5 h-5 text-slate-600" />
                  </div>
                  <div>
                    <span className="font-medium text-slate-800">{label}</span>
                    <p className="text-xs text-slate-500">{desc}</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleNotification(key as keyof typeof notifications)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${
                    notifications[key as keyof typeof notifications] ? 'bg-medical-primary' : 'bg-slate-300'
                  }`}
                >
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    notifications[key as keyof typeof notifications] ? 'left-7' : 'left-1'
                  }`} />
                </button>
              </div>
            ))}
          </Card>
        </div>

        {/* Privacy & Security */}
        <div>
          <h3 className="font-semibold text-slate-800 mb-3 text-sm uppercase tracking-wide">Privacy & Security</h3>
          <div className="space-y-2">
            <Card className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <span className="font-medium text-slate-800">Privacy Settings</span>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </Card>
            <Card className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-purple-600" />
                </div>
                <span className="font-medium text-slate-800">Data & Storage</span>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </Card>
          </div>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold text-slate-800 mb-3 text-sm uppercase tracking-wide">Support</h3>
          <div className="space-y-2">
            <Card className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-orange-600" />
                </div>
                <span className="font-medium text-slate-800">Help Center</span>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </Card>
            <Card className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <span className="font-medium text-slate-800">Terms of Service</span>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </Card>
          </div>
        </div>

        {/* App Info */}
        <Card className="text-center py-4">
          <p className="text-lg font-bold text-slate-800">HealthMate AI</p>
          <p className="text-sm text-slate-500">Version 1.0.0</p>
          <p className="text-xs text-slate-400 mt-2">
            Your personal AI-powered health companion
          </p>
        </Card>

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 py-4 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition-colors">
          <LogOut className="w-5 h-5" />
          Log Out
        </button>
      </div>

      {/* Language Modal */}
      {showLanguageModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center"
          onClick={() => setShowLanguageModal(false)}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            className="bg-white w-full max-w-md rounded-t-3xl p-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-800">Select Language</h3>
              <button onClick={() => setShowLanguageModal(false)}>
                <span className="text-2xl text-slate-400">&times;</span>
              </button>
            </div>
            <div className="space-y-2">
              {languages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setSelectedLanguage(lang)
                    setShowLanguageModal(false)
                  }}
                  className={`w-full flex items-center justify-between p-4 rounded-xl transition-colors ${
                    selectedLanguage === lang 
                      ? 'bg-medical-blue-50 border-2 border-medical-primary' 
                      : 'bg-slate-50 border-2 border-transparent'
                  }`}
                >
                  <span className={`font-medium ${
                    selectedLanguage === lang ? 'text-medical-primary' : 'text-slate-700'
                  }`}>
                    {lang}
                  </span>
                  {selectedLanguage === lang && (
                    <div className="w-6 h-6 bg-medical-primary rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
