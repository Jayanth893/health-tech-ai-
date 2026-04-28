import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Bell, Settings } from 'lucide-react'
import { motion } from 'framer-motion'

interface HeaderProps {
  title: string
  showBack?: boolean
  showNotification?: boolean
  showSettings?: boolean
  onBack?: () => void
  rightAction?: React.ReactNode
}

export default function Header({
  title,
  showBack = true,
  showNotification = false,
  showSettings = false,
  onBack,
  rightAction,
}: HeaderProps) {
  const navigate = useNavigate()

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 safe-area-top"
    >
      <div className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          {showBack && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={onBack || (() => navigate(-1))}
              className="p-2 -ml-2 rounded-xl bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <ChevronLeft size={22} />
            </motion.button>
          )}
          <h1 className="text-lg font-semibold text-slate-800">{title}</h1>
        </div>

        <div className="flex items-center gap-2">
          {showNotification && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="relative p-2 rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-medical-danger rounded-full" />
            </motion.button>
          )}
          {showSettings && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('/settings')}
              className="p-2 rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <Settings size={20} />
            </motion.button>
          )}
          {rightAction}
        </div>
      </div>
    </motion.header>
  )
}
