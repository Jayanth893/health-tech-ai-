import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Shield, Loader2 } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/Button'

export default function VerifyOTPScreen() {
  const navigate = useNavigate()
  const { verifyOTP, user } = useAuth()
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [countdown, setCountdown] = useState(60)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(c => c - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value[0]
    if (!/^\d*$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    setError('')

    // Move to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    // Auto-submit when all digits entered
    if (index === 5 && value) {
      const fullOtp = [...newOtp.slice(0, 5), value].join('')
      handleVerify(fullOtp)
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleVerify = async (fullOtp: string) => {
    if (fullOtp.length !== 6) {
      setError('Please enter all 6 digits')
      return
    }

    setIsLoading(true)
    setError('')

    const result = await verifyOTP(fullOtp)

    if (result.success) {
      navigate('/home')
    } else {
      setError(result.message)
      setOtp(['', '', '', '', '', ''])
      inputRefs.current[0]?.focus()
    }

    setIsLoading(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleVerify(otp.join(''))
  }

  const handleResend = () => {
    setCountdown(60)
    // In a real implementation, you'd call an API to resend OTP
    // For now, we'll just reset the countdown
  }

  // Redirect if no user (shouldn't happen with proper routing)
  if (!user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-slate-500">Session expired. Please login again.</p>
        <Button onClick={() => navigate('/login')} className="mt-4">
          Go to Login
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="pt-12 pb-6 px-6 safe-area-top">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-medical-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-medical-primary" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Enter OTP</h1>
          <p className="text-slate-400 text-sm">
            We've sent a 6-digit code to{' '}
            <strong className="text-slate-600">{user.email}</strong>
          </p>
        </motion.div>
      </div>

      {/* OTP Input */}
      <div className="flex-1 px-6">
        <motion.form
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="flex justify-center gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={el => inputRefs.current[index] = el}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                disabled={isLoading}
                className={`w-12 h-14 text-center text-2xl font-bold rounded-xl border-2 transition-all
                  ${error 
                    ? 'border-red-300 bg-red-50 text-red-600' 
                    : digit 
                      ? 'border-medical-primary bg-medical-blue-50 text-slate-800' 
                      : 'border-slate-200 bg-white text-slate-800'
                  }
                  focus:border-medical-primary focus:ring-2 focus:ring-medical-primary/20 outline-none
                  disabled:opacity-50 disabled:cursor-not-allowed
                `}
              />
            ))}
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <p className="text-red-500 text-sm">{error}</p>
            </motion.div>
          )}

          <Button
            type="submit"
            fullWidth
            size="lg"
            loading={isLoading}
            disabled={otp.join('').length !== 6}
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Verifying...
              </>
            ) : (
              'Verify'
            )}
          </Button>

          {/* Resend Code */}
          <div className="text-center">
            {countdown > 0 ? (
              <p className="text-slate-400 text-sm">
                Resend code in <span className="font-medium">{countdown}s</span>
              </p>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                className="text-medical-primary font-medium text-sm hover:underline"
              >
                Resend Code
              </button>
            )}
          </div>
        </motion.form>
      </div>

      {/* Security Note */}
      <div className="px-6 py-6 safe-area-bottom">
        <p className="text-center text-slate-400 text-xs">
          For your security, never share your OTP with anyone.
          <br />
          Our team will never ask for your code.
        </p>
      </div>
    </div>
  )
}
