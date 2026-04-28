import { useLocation, useNavigate } from 'react-router-dom'
import { 
  Home, 
  Pill, 
  MessageCircle, 
  User, 
  Activity, 
  Stethoscope,
  Phone,
  Settings,
  LogOut,
  Heart,
  Sparkles
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'

const navItems = [
  { path: '/home', icon: Home, label: 'Dashboard' },
  { path: '/symptom-checker', icon: Stethoscope, label: 'Symptom Checker' },
  { path: '/medicine', icon: Pill, label: 'Medicine' },
  { path: '/chatbot', icon: MessageCircle, label: 'AI Chat' },
  { path: '/history', icon: Activity, label: 'History' },
  { path: '/emergency', icon: Phone, label: 'Emergency' },
]

const bottomItems = [
  { path: '/profile', icon: User, label: 'Profile' },
  { path: '/settings', icon: Settings, label: 'Settings' },
]

export default function SidebarNavigation() {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout } = useAuth()

  return (
    <div className="hidden lg:flex flex-col w-64 h-screen bg-white border-r border-slate-200 fixed left-0 top-0 z-50">
      {/* Logo */}
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-medical-primary to-medical-accent rounded-xl flex items-center justify-center shadow-lg">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-slate-800 text-lg">HealthMate</h1>
            <div className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span className="text-xs text-slate-500">AI Powered</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-3">
          Main Menu
        </p>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          const Icon = item.icon
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-medical-primary text-white shadow-md' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-medical-primary'
              }`}
            >
              <Icon 
                size={20} 
                className={`transition-transform duration-200 group-hover:scale-110 ${
                  isActive ? 'text-white' : ''
                }`}
              />
              <span className="font-medium">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="sidebarActive"
                  className="ml-auto w-1.5 h-1.5 bg-white rounded-full"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          )
        })}

        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 mt-6 px-3">
          Account
        </p>
        {bottomItems.map((item) => {
          const isActive = location.pathname === item.path
          const Icon = item.icon
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-medical-primary text-white shadow-md' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-medical-primary'
              }`}
            >
              <Icon 
                size={20} 
                className={`transition-transform duration-200 group-hover:scale-110 ${
                  isActive ? 'text-white' : ''
                }`}
              />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-100">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-slate-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200 group"
        >
          <LogOut size={20} className="transition-transform duration-200 group-hover:scale-110" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  )
}
