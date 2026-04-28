import { useLocation, useNavigate } from 'react-router-dom'
import { Home, Pill, MessageCircle, User, Activity } from 'lucide-react'
import { motion } from 'framer-motion'

const navItems = [
  { path: '/home', icon: Home, label: 'Home' },
  { path: '/medicine', icon: Pill, label: 'Medicine' },
  { path: '/chatbot', icon: MessageCircle, label: 'AI Chat' },
  { path: '/history', icon: Activity, label: 'History' },
  { path: '/profile', icon: User, label: 'Profile' },
]

export default function BottomNavigation() {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
      <div className="max-w-md mx-auto">
        <nav className="glass border-t border-slate-200 px-2 py-2 safe-area-bottom">
          <div className="flex items-center justify-around">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path
              const Icon = item.icon
              
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className="relative flex flex-col items-center justify-center p-2 min-w-[60px]"
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-medical-blue-100 rounded-xl"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <div className="relative z-10 flex flex-col items-center">
                    <Icon 
                      size={22} 
                      className={`transition-colors duration-300 ${
                        isActive ? 'text-medical-primary' : 'text-slate-400'
                      }`}
                    />
                    <span 
                      className={`text-[10px] mt-1 font-medium transition-colors duration-300 ${
                        isActive ? 'text-medical-primary' : 'text-slate-400'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </nav>
      </div>
    </div>
  )
}
