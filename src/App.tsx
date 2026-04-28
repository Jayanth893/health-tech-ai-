import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import SplashScreen from './screens/SplashScreen'
import OnboardingScreen from './screens/OnboardingScreen'
import LoginScreen from './screens/LoginScreen'
import SignupScreen from './screens/SignupScreen'
import ForgotPasswordScreen from './screens/ForgotPasswordScreen'
import ResetPasswordScreen from './screens/ResetPasswordScreen'
import VerifyOTPScreen from './screens/VerifyOTPScreen'
import AuthCallback from './screens/AuthCallback'
import HomeDashboard from './screens/HomeDashboard'
import SymptomChecker from './screens/SymptomChecker'
import AIResults from './screens/AIResults'
import MedicineReminder from './screens/MedicineReminder'
import AIChatbot from './screens/AIChatbot'
import Profile from './screens/Profile'
import History from './screens/History'
import Emergency from './screens/Emergency'
import Settings from './screens/Settings'
import BottomNavigation from './components/BottomNavigation'
import SidebarNavigation from './components/SidebarNavigation'
import ProtectedRoute from './components/ProtectedRoute'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import { useAuth } from './contexts/AuthContext'
import { useState, useEffect } from 'react'

const pageTransition = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
  transition: { duration: 0.3, ease: 'easeInOut' }
}

const AnimatedPage = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={pageTransition.initial}
    animate={pageTransition.animate}
    exit={pageTransition.exit}
    transition={pageTransition.transition}
    className="min-h-screen"
  >
    {children}
  </motion.div>
)

function App() {
  const [showSplash, setShowSplash] = useState(true)
  const location = useLocation()
  const { isAuthenticated, isLoading } = useAuth()
  
  // Enable keyboard shortcuts for desktop
  useKeyboardShortcuts()
  
  const isAuthPage = ['/onboarding', '/login', '/signup', '/forgot-password'].includes(location.pathname)
  const isSplash = location.pathname === '/'

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  // Show loading while checking auth state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-medical-primary to-medical-secondary rounded-xl flex items-center justify-center animate-pulse">
            <span className="text-white font-bold text-xl">H</span>
          </div>
          <p className="text-slate-500 text-sm">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 relative">
      {/* Desktop Sidebar */}
      <SidebarNavigation />
      
      {/* Main Content Area */}
      <div className="lg:ml-64 min-h-screen">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
          <Route 
            path="/" 
            element={
              showSplash ? <SplashScreen /> : (
                isAuthenticated ? <Navigate to="/home" replace /> : <Navigate to="/onboarding" replace />
              )
            } 
          />
          <Route 
            path="/onboarding" 
            element={
              isAuthenticated ? <Navigate to="/home" replace /> : (
                <AnimatedPage>
                  <OnboardingScreen />
                </AnimatedPage>
              )
            } 
          />
          <Route 
            path="/login" 
            element={
              isAuthenticated ? <Navigate to="/home" replace /> : (
                <AnimatedPage>
                  <LoginScreen />
                </AnimatedPage>
              )
            } 
          />
          <Route 
            path="/signup" 
            element={
              isAuthenticated ? <Navigate to="/home" replace /> : (
                <AnimatedPage>
                  <SignupScreen />
                </AnimatedPage>
              )
            } 
          />
          <Route 
            path="/forgot-password" 
            element={
              isAuthenticated ? <Navigate to="/home" replace /> : (
                <AnimatedPage>
                  <ForgotPasswordScreen />
                </AnimatedPage>
              )
            } 
          />
          <Route 
            path="/reset-password" 
            element={
              <AnimatedPage>
                <ResetPasswordScreen />
              </AnimatedPage>
            } 
          />
          <Route 
            path="/verify-otp" 
            element={
              <AnimatedPage>
                <VerifyOTPScreen />
              </AnimatedPage>
            } 
          />
          <Route 
            path="/auth/callback" 
            element={
              <AnimatedPage>
                <AuthCallback />
              </AnimatedPage>
            } 
          />
          <Route 
            path="/home" 
            element={
              <ProtectedRoute>
                <AnimatedPage>
                  <HomeDashboard />
                </AnimatedPage>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/symptom-checker" 
            element={
              <ProtectedRoute>
                <AnimatedPage>
                  <SymptomChecker />
                </AnimatedPage>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/ai-results" 
            element={
              <ProtectedRoute>
                <AnimatedPage>
                  <AIResults />
                </AnimatedPage>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/medicine" 
            element={
              <ProtectedRoute>
                <AnimatedPage>
                  <MedicineReminder />
                </AnimatedPage>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/chatbot" 
            element={
              <ProtectedRoute>
                <AnimatedPage>
                  <AIChatbot />
                </AnimatedPage>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <AnimatedPage>
                  <Profile />
                </AnimatedPage>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/history" 
            element={
              <ProtectedRoute>
                <AnimatedPage>
                  <History />
                </AnimatedPage>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/emergency" 
            element={
              <ProtectedRoute>
                <AnimatedPage>
                  <Emergency />
                </AnimatedPage>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/settings" 
            element={
              <ProtectedRoute>
                <AnimatedPage>
                  <Settings />
                </AnimatedPage>
              </ProtectedRoute>
            } 
          />
          </Routes>
        </AnimatePresence>
        
        {/* Mobile Bottom Navigation - hidden on desktop */}
        {!isAuthPage && !isSplash && <BottomNavigation />}
      </div>
    </div>
  )
}

export default App
