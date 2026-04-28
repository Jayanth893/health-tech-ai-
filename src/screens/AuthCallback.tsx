import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { tokenManager, authAPI } from '../services/api.service'
import Button from '../components/Button'

export default function AuthCallback() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [message, setMessage] = useState('Processing authentication...')

  useEffect(() => {
    const processAuth = async () => {
      const token = searchParams.get('token')
      const refreshToken = searchParams.get('refresh')
      const error = searchParams.get('error')

      if (error) {
        setStatus('error')
        setMessage('Authentication failed. Please try again.')
        return
      }

      if (!token || !refreshToken) {
        setStatus('error')
        setMessage('Invalid authentication response.')
        return
      }

      try {
        // Store tokens
        tokenManager.setTokens({ accessToken: token, refreshToken })

        // Fetch user data
        const response = await authAPI.getMe()

        if (response.success && response.data) {
          tokenManager.setUser(response.data.user)
          setStatus('success')
          setMessage('Authentication successful!')
          
          // Redirect after a brief delay
          setTimeout(() => {
            navigate('/home')
          }, 1500)
        } else {
          throw new Error('Failed to get user data')
        }
      } catch (err) {
        tokenManager.clearTokens()
        setStatus('error')
        setMessage('Failed to complete authentication. Please try again.')
      }
    }

    processAuth()
  }, [searchParams, navigate])

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center"
      >
        {/* Status Icon */}
        <div className="mb-6">
          {status === 'loading' && (
            <div className="w-20 h-20 bg-medical-blue-100 rounded-full flex items-center justify-center mx-auto">
              <Loader2 className="w-10 h-10 text-medical-primary animate-spin" />
            </div>
          )}
          {status === 'success' && (
            <div className="w-20 h-20 bg-medical-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10 text-medical-success" />
            </div>
          )}
          {status === 'error' && (
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto">
              <AlertCircle className="w-10 h-10 text-red-500" />
            </div>
          )}
        </div>

        {/* Message */}
        <h2 className="text-xl font-bold text-slate-800 mb-2">
          {status === 'loading' && 'Authenticating...'}
          {status === 'success' && 'Welcome!'}
          {status === 'error' && 'Authentication Failed'}
        </h2>
        <p className="text-slate-500 mb-6">{message}</p>

        {/* Action Button */}
        {status === 'error' && (
          <Button onClick={() => navigate('/login')}>
            Back to Login
          </Button>
        )}

        {/* Loading indicator */}
        {status === 'loading' && (
          <div className="flex justify-center gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-medical-primary rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
              />
            ))}
          </div>
        )}
      </motion.div>
    </div>
  )
}
