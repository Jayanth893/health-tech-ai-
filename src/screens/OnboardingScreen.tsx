import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Stethoscope, Bot, Pill, ShieldAlert, ChevronRight, ChevronLeft } from 'lucide-react'
import Button from '../components/Button'

const slides = [
  {
    icon: Stethoscope,
    title: 'AI Symptom Checker',
    description: 'Describe your symptoms and get instant AI-powered health insights. Our advanced system analyzes thousands of conditions to help you understand your health better.',
    color: 'from-blue-500 to-cyan-400',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Bot,
    title: 'Personal Health Assistant',
    description: 'Your 24/7 AI companion for health advice. Ask questions, get personalized recommendations, and manage your wellness journey with expert guidance.',
    color: 'from-medical-primary to-medical-accent',
    bgColor: 'bg-medical-blue-50',
  },
  {
    icon: Pill,
    title: 'Medicine Reminders',
    description: 'Never miss a dose again. Set up personalized medication schedules with smart reminders. Track your daily intake and maintain your health routine effortlessly.',
    color: 'from-medical-secondary to-emerald-400',
    bgColor: 'bg-medical-green-50',
  },
  {
    icon: ShieldAlert,
    title: 'Emergency Support',
    description: 'Quick access to emergency services, nearby hospitals, and your emergency contacts. Your safety is our priority with one-tap emergency assistance.',
    color: 'from-orange-500 to-red-400',
    bgColor: 'bg-orange-50',
  },
]

export default function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const navigate = useNavigate()

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1)
    } else {
      navigate('/login')
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1)
    }
  }

  const skip = () => {
    navigate('/login')
  }

  const slide = slides[currentSlide]
  const Icon = slide.icon

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Skip button */}
      <div className="flex justify-end p-4 safe-area-top">
        <button
          onClick={skip}
          className="text-slate-400 text-sm font-medium px-3 py-2 hover:text-slate-600 transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-sm"
          >
            {/* Icon */}
            <div className={`w-32 h-32 mx-auto ${slide.bgColor} rounded-3xl flex items-center justify-center mb-8`}>
              <div className={`w-24 h-24 bg-gradient-to-br ${slide.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                <Icon className="w-12 h-12 text-white" />
              </div>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold text-slate-800 text-center mb-4">
              {slide.title}
            </h2>

            {/* Description */}
            <p className="text-slate-500 text-center leading-relaxed text-base">
              {slide.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination dots */}
      <div className="flex justify-center gap-2 mb-8">
        {slides.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'w-8 bg-medical-primary' 
                : 'w-2 bg-slate-200'
            }`}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>

      {/* Navigation buttons */}
      <div className="px-6 pb-8 safe-area-bottom">
        <div className="flex items-center gap-4">
          {currentSlide > 0 && (
            <Button
              variant="ghost"
              size="lg"
              onClick={prevSlide}
              icon={ChevronLeft}
              className="px-4"
            />
          )}
          
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={nextSlide}
            className="flex-1"
          >
            {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
            {currentSlide < slides.length - 1 && <ChevronRight size={20} />}
          </Button>
        </div>
      </div>
    </div>
  )
}
