import { motion } from 'framer-motion'
import { Heart, Activity, Sparkles } from 'lucide-react'

export default function SplashScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-primary via-medical-accent to-medical-secondary flex items-center justify-center overflow-hidden">
      {/* Animated background circles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/10"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [1, 2, 3],
              opacity: [0.3, 0.2, 0],
            }}
            transition={{
              duration: 3,
              delay: i * 1,
              repeat: Infinity,
              ease: "easeOut"
            }}
            style={{
              width: 200 + i * 100,
              height: 200 + i * 100,
              left: '50%',
              top: '50%',
              marginLeft: -(100 + i * 50),
              marginTop: -(100 + i * 50),
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        {/* Logo Container */}
        <motion.div
          animate={{ 
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative"
        >
          <div className="w-32 h-32 bg-white rounded-3xl shadow-2xl flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-medical-blue-100 to-medical-green-100 opacity-50" />
            <div className="relative z-10 flex items-center justify-center">
              <Heart className="w-14 h-14 text-medical-primary fill-medical-primary/20" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute"
              >
                <Sparkles className="w-6 h-6 text-medical-secondary absolute -top-8 -right-8" />
              </motion.div>
            </div>
            <Activity className="w-6 h-6 text-medical-accent absolute bottom-3 right-3" />
          </div>
          
          {/* Glow effect */}
          <div className="absolute -inset-4 bg-white/20 rounded-3xl blur-xl -z-10" />
        </motion.div>

        {/* App Name */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-8 text-center"
        >
          <h1 className="text-3xl font-bold text-white tracking-tight">
            HealthMate
          </h1>
          <span className="text-3xl font-bold text-white/90">AI</span>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-white/70 text-sm mt-2 font-medium"
          >
            AI Symptom Checker + Personal Health Assistant
          </motion.p>
        </motion.div>

        {/* Loading indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-10 flex items-center gap-2"
        >
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-white rounded-full"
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
          <span className="text-white/60 text-xs font-medium">Loading...</span>
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-medical-primary/50 to-transparent" />
    </div>
  )
}
