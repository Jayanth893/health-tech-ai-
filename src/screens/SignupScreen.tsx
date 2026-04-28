import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Mail, Lock, User, Eye, EyeOff, Phone, Chrome, ArrowRight } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/Button'
import Input from '../components/Input'

export default function SignupScreen() {
  const navigate = useNavigate()
  const { register, googleLogin } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (step === 1) {
      // Validate first step
      if (!formData.name || !formData.email) {
        setError('Please fill in all required fields')
        return
      }
      setStep(2)
      return
    }
    
    // Validate password
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }
    if (!/[a-z]/.test(formData.password) || !/[A-Z]/.test(formData.password) || !/\d/.test(formData.password)) {
      setError('Password must contain uppercase, lowercase, and number')
      return
    }
    
    setIsLoading(true)

    const result = await register(formData.name, formData.email, formData.password, formData.phone)

    if (result.success) {
      navigate('/home')
    } else {
      setError(result.message)
    }
    
    setIsLoading(false)
  }

  const handleGoogleLogin = () => {
    try {
      setIsLoading(true)
      googleLogin()
    } catch (error) {
      setError('Google sign-in failed. Please try again.')
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="pt-12 pb-6 px-6 safe-area-top">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center gap-3"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-medical-primary to-medical-secondary rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-xl">H</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">Create Account</h1>
            <p className="text-slate-400 text-sm">Step {step} of 2</p>
          </div>
        </motion.div>
      </div>

      {/* Form */}
      <div className="flex-1 px-6">
        <motion.form
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 bg-red-50 border border-red-200 rounded-xl"
            >
              <p className="text-red-600 text-sm">{error}</p>
            </motion.div>
          )}

          {step === 1 ? (
            <>
              <Input
                label="Full Name"
                type="text"
                placeholder="Enter your full name"
                icon={User}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />

              <Input
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                icon={Mail}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />

              <Input
                label="Phone Number"
                type="tel"
                placeholder="Enter your phone number"
                icon={Phone}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </>
          ) : (
            <>
              <div className="relative">
                <Input
                  label="Create Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a strong password"
                  icon={Lock}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-[38px] text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <div className="bg-medical-blue-50 p-4 rounded-xl">
                <p className="text-sm text-slate-600 mb-2">Password must contain:</p>
                <ul className="text-xs text-slate-500 space-y-1">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-medical-secondary rounded-full" />
                    At least 8 characters
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-medical-secondary rounded-full" />
                    One uppercase letter
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-medical-secondary rounded-full" />
                    One number
                  </li>
                </ul>
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 mt-0.5 rounded border-slate-300 text-medical-primary focus:ring-medical-primary" 
                  required
                />
                <span className="text-sm text-slate-600">
                  I agree to the{' '}
                  <button type="button" className="text-medical-primary hover:underline">Terms of Service</button>
                  {' '}and{' '}
                  <button type="button" className="text-medical-primary hover:underline">Privacy Policy</button>
                </span>
              </label>
            </>
          )}

          <Button
            type="submit"
            fullWidth
            size="lg"
            loading={isLoading}
            className="mt-2"
          >
            {step === 1 ? 'Continue' : 'Create Account'}
            <ArrowRight size={20} />
          </Button>
        </motion.form>

        {/* Divider */}
        {step === 1 && (
          <>
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-slate-200" />
              <span className="text-slate-400 text-sm">or sign up with</span>
              <div className="flex-1 h-px bg-slate-200" />
            </div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Button
                variant="outline"
                fullWidth
                size="lg"
                icon={Chrome}
                className="border-slate-200"
                onClick={handleGoogleLogin}
                loading={isLoading}
                disabled={isLoading}
              >
                Continue with Google
              </Button>
            </motion.div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="px-6 py-6 safe-area-bottom">
        <p className="text-center text-slate-500 text-sm">
          Already have an account?{' '}
          <button
            onClick={() => navigate('/login')}
            className="text-medical-primary font-semibold hover:underline"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  )
}
