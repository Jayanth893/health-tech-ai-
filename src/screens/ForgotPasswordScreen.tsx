import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/Button'
import Input from '../components/Input'

export default function ForgotPasswordScreen() {
  const navigate = useNavigate()
  const { forgotPassword } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    const result = await forgotPassword(email)
    
    if (result.success) {
      setIsSuccess(true)
    } else {
      setError(result.message)
    }
    
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="pt-8 pb-6 px-6 safe-area-top">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/login')}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6"
        >
          <ArrowLeft size={20} />
          <span className="text-sm font-medium">Back to Login</span>
        </motion.button>

        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Forgot Password?</h1>
          <p className="text-slate-400 text-sm">
            Enter your email and we'll send you a link to reset your password.
          </p>
        </motion.div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6">
        {!isSuccess ? (
          <motion.form
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <Input
              label="Email Address"
              type="email"
              placeholder="Enter your email"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-red-50 border border-red-200 rounded-xl"
              >
                <p className="text-red-600 text-sm">{error}</p>
              </motion.div>
            )}

            <Button
              type="submit"
              fullWidth
              size="lg"
              loading={isLoading}
              className="mt-4"
            >
              Send Reset Link
            </Button>
          </motion.form>
        ) : (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-8"
          >
            <div className="w-20 h-20 bg-medical-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-medical-success" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-3">Check Your Email</h2>
            <p className="text-slate-500 mb-6">
              We've sent a password reset link to <strong>{email}</strong>. 
              Please check your inbox and follow the instructions.
            </p>
            <Button
              variant="outline"
              fullWidth
              size="lg"
              onClick={() => navigate('/login')}
            >
              Back to Login
            </Button>
          </motion.div>
        )}
      </div>

      {/* Help text */}
      <div className="px-6 py-6 safe-area-bottom">
        <p className="text-center text-slate-400 text-sm">
          Didn't receive the email?{' '}
          <button
            onClick={() => setIsSuccess(false)}
            className="text-medical-primary font-medium hover:underline"
            disabled={isLoading}
          >
            Try again
          </button>
        </p>
      </div>
    </div>
  )
}
