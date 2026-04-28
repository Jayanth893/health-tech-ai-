import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Search, 
  X, 
  Thermometer,
  Clock,
  AlertCircle,
  ArrowRight,
  Sparkles,
  Plus,
  FileText,
  Shield,
  Activity
} from 'lucide-react'
import Header from '../components/Header'
import Button from '../components/Button'
import Card from '../components/Card'

// Comprehensive symptom database organized by body systems
const symptomDatabase = {
  general: [
    'Fever', 'Fatigue', 'Weakness', 'Chills', 'Sweating', 'Weight Loss', 
    'Weight Gain', 'Loss of Appetite', 'Insomnia', 'Excessive Sleepiness'
  ],
  head: [
    'Headache', 'Migraine', 'Dizziness', 'Lightheadedness', 'Confusion', 
    'Memory Problems', 'Difficulty Concentrating', 'Blurred Vision', 
    'Double Vision', 'Sensitivity to Light', 'Eye Pain'
  ],
  respiratory: [
    'Cough', 'Dry Cough', 'Wet Cough', 'Shortness of Breath', 'Wheezing',
    'Chest Congestion', 'Runny Nose', 'Stuffy Nose', 'Sneezing', 'Sore Throat',
    'Difficulty Swallowing', 'Hoarseness'
  ],
  cardiovascular: [
    'Chest Pain', 'Chest Tightness', 'Heart Palpitations', 'Rapid Heartbeat',
    'Slow Heartbeat', 'High Blood Pressure', 'Low Blood Pressure', 'Cold Extremities'
  ],
  digestive: [
    'Nausea', 'Vomiting', 'Diarrhea', 'Constipation', 'Stomach Pain', 'Bloating',
    'Gas', 'Heartburn', 'Acid Reflux', 'Indigestion', 'Loss of Appetite',
    'Excessive Hunger', 'Abdominal Cramping', 'Blood in Stool'
  ],
  muscular: [
    'Body Pain', 'Muscle Weakness', 'Muscle Cramps', 'Joint Pain', 'Back Pain',
    'Neck Pain', 'Shoulder Pain', 'Muscle Stiffness', 'Joint Swelling',
    'Limited Range of Motion'
  ],
  neurological: [
    'Numbness', 'Tingling', 'Tremors', 'Seizures', 'Loss of Balance',
    'Coordination Problems', 'Slurred Speech', 'Facial Drooping'
  ],
  skin: [
    'Rash', 'Itching', 'Redness', 'Hives', 'Dry Skin', 'Oily Skin',
    'Bruising', 'Yellow Skin', 'Pale Skin', 'Excessive Sweating'
  ],
  psychological: [
    'Anxiety', 'Depression', 'Mood Swings', 'Irritability', 'Stress',
    'Panic Attacks', 'Excessive Worry', 'Loss of Interest'
  ]
}

// Flatten all symptoms for search
const allSymptoms = Object.values(symptomDatabase).flat()

const bodySystems = [
  { 
    id: 'head', 
    name: 'Head & Eyes', 
    icon: '👤', 
    color: 'bg-purple-500',
    symptoms: symptomDatabase.head 
  },
  { 
    id: 'respiratory', 
    name: 'Respiratory', 
    icon: '🫁', 
    color: 'bg-blue-500',
    symptoms: symptomDatabase.respiratory 
  },
  { 
    id: 'cardiovascular', 
    name: 'Heart & Chest', 
    icon: '❤️', 
    color: 'bg-red-500',
    symptoms: symptomDatabase.cardiovascular 
  },
  { 
    id: 'digestive', 
    name: 'Digestive', 
    icon: '🫃', 
    color: 'bg-orange-500',
    symptoms: symptomDatabase.digestive 
  },
  { 
    id: 'muscular', 
    name: 'Muscles & Joints', 
    icon: '💪', 
    color: 'bg-green-500',
    symptoms: symptomDatabase.muscular 
  },
  { 
    id: 'neurological', 
    name: 'Nervous System', 
    icon: '🧠', 
    color: 'bg-indigo-500',
    symptoms: symptomDatabase.neurological 
  },
  { 
    id: 'skin', 
    name: 'Skin', 
    icon: '🔬', 
    color: 'bg-pink-500',
    symptoms: symptomDatabase.skin 
  },
  { 
    id: 'general', 
    name: 'General', 
    icon: '🌡️', 
    color: 'bg-medical-primary',
    symptoms: symptomDatabase.general 
  },
]

const severityLevels = [
  { value: 'mild', label: 'Mild', color: 'bg-medical-green-100 text-medical-green-700' },
  { value: 'moderate', label: 'Moderate', color: 'bg-amber-100 text-amber-700' },
  { value: 'severe', label: 'Severe', color: 'bg-red-100 text-red-700' },
]

const durationOptions = [
  { value: 'hours', label: 'Few Hours' },
  { value: 'day', label: '1 Day' },
  { value: 'week', label: 'Few Days' },
  { value: 'month', label: 'Week or More' },
]

export default function SymptomChecker() {
  const navigate = useNavigate()
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedBodySystem, setSelectedBodySystem] = useState<string | null>(null)
  const [severity, setSeverity] = useState('moderate')
  const [duration, setDuration] = useState('day')
  const [temperature, setTemperature] = useState('')
  const [additionalNotes, setAdditionalNotes] = useState('')
  const [step, setStep] = useState(1)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showSearchResults, setShowSearchResults] = useState(false)

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptom) 
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    )
  }

  const addSymptomFromSearch = (symptom: string) => {
    if (!selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms([...selectedSymptoms, symptom])
    }
    setSearchQuery('')
    setShowSearchResults(false)
  }

  const filteredSymptoms = searchQuery.length > 0 
    ? allSymptoms.filter(s => 
        s.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !selectedSymptoms.includes(s)
      ).slice(0, 8)
    : []

  const getRecommendedSymptoms = () => {
    if (selectedBodySystem) {
      const system = bodySystems.find(s => s.id === selectedBodySystem)
      return system?.symptoms.filter(s => !selectedSymptoms.includes(s)).slice(0, 6) || []
    }
    return symptomDatabase.general.filter(s => !selectedSymptoms.includes(s)).slice(0, 6)
  }

  const handleAnalyze = async () => {
    if (selectedSymptoms.length === 0) {
      alert('Please select at least one symptom to analyze.')
      return
    }

    setIsAnalyzing(true)
    try {
      // Call AI backend API (try with token if available)
      const token = localStorage.getItem('token')
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      }
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`
      }

      const response = await fetch('http://localhost:5000/api/ai/analyze-symptoms', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          symptoms: selectedSymptoms.map(s => ({
            name: s,
            severity,
            duration,
            notes: additionalNotes
          })),
          additionalContext: additionalNotes
        })
      })

      const data = await response.json()
      
      if (data.success) {
        setIsAnalyzing(false)
        navigate('/ai-results', { 
          state: { 
            symptoms: selectedSymptoms,
            severity,
            duration,
            temperature,
            notes: additionalNotes,
            aiAnalysis: data.data.analysis,
            disclaimer: data.data.disclaimer,
            symptomId: data.data.symptomId,
            aiResultId: data.data.aiResultId
          }
        })
      } else {
        throw new Error(data.message || 'Analysis failed')
      }
    } catch (error) {
      console.error('Error analyzing symptoms:', error)
      setIsAnalyzing(false)
      
      // Fallback: Navigate with basic analysis if API fails
      const fallbackAnalysis = {
        possibleConditions: [
          { name: 'General Condition', confidence: 0.6, severity: severity === 'severe' ? 'high' : 'moderate' }
        ],
        recommendations: [
          'Rest and stay hydrated',
          'Monitor your symptoms',
          'Consult a healthcare provider if symptoms persist'
        ],
        precautions: [
          'Seek immediate medical attention if symptoms worsen',
          'Keep track of symptom changes'
        ],
        urgency: severity === 'severe' ? 'high' : 'medium'
      }
      
      alert('Backend server unavailable. Using basic analysis. Please ensure the backend is running on port 5000.')
      
      navigate('/ai-results', { 
        state: { 
          symptoms: selectedSymptoms,
          severity,
          duration,
          temperature,
          notes: additionalNotes,
          aiAnalysis: fallbackAnalysis,
          disclaimer: 'This is a basic analysis. For accurate diagnosis, please consult a healthcare professional.',
          symptomId: null,
          aiResultId: null
        }
      })
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <Header title="Symptom Checker" showNotification />

      <div className="px-4 py-4">
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`h-1.5 rounded-full transition-all duration-300 ${
              s <= step ? 'w-8 bg-medical-primary' : 'w-4 bg-slate-200'
            }`} />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {/* Search with Autocomplete */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search symptoms (e.g., headache, fever, cough)..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setShowSearchResults(e.target.value.length > 0)
                  }}
                  onFocus={() => setShowSearchResults(searchQuery.length > 0)}
                  className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3.5
                    focus:outline-none focus:ring-2 focus:ring-medical-primary/20 focus:border-medical-primary"
                />
                
                {/* Search Results Dropdown */}
                <AnimatePresence>
                  {showSearchResults && filteredSymptoms.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 
                        rounded-xl shadow-lg z-20 max-h-64 overflow-y-auto"
                    >
                      {filteredSymptoms.map((symptom) => (
                        <button
                          key={symptom}
                          onClick={() => addSymptomFromSearch(symptom)}
                          className="w-full px-4 py-3 text-left hover:bg-slate-50 transition-colors
                            border-b border-slate-100 last:border-0 flex items-center gap-3"
                        >
                          <span className="w-8 h-8 bg-medical-primary/10 rounded-lg flex items-center justify-center">
                            <Search className="w-4 h-4 text-medical-primary" />
                          </span>
                          <span className="text-slate-700">{symptom}</span>
                          <Plus className="w-4 h-4 text-slate-400 ml-auto" />
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Selected Symptoms */}
              <AnimatePresence>
                {selectedSymptoms.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex flex-wrap gap-2"
                  >
                    {selectedSymptoms.map(symptom => (
                      <motion.button
                        key={symptom}
                        layout
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        onClick={() => toggleSymptom(symptom)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-medical-primary text-white 
                          rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow"
                      >
                        {symptom}
                        <X className="w-3.5 h-3.5" />
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Body Systems Grid */}
              <div>
                <p className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-medical-primary" />
                  Select Body System
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {bodySystems.map(system => (
                    <motion.button
                      key={system.id}
                      whileTap={{ scale: 0.95 }}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelectedBodySystem(
                        selectedBodySystem === system.id ? null : system.id
                      )}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        selectedBodySystem === system.id
                          ? `border-medical-primary bg-medical-blue-50 shadow-md`
                          : 'border-slate-200 bg-white hover:border-medical-primary/30'
                      }`}
                    >
                      <span className="text-2xl mb-1 block">{system.icon}</span>
                      <span className="text-[10px] font-medium text-slate-700 leading-tight block">
                        {system.name}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Recommended Symptoms */}
              <div>
                <p className="text-sm font-medium text-slate-700 mb-3">
                  {selectedBodySystem 
                    ? `Common ${bodySystems.find(s => s.id === selectedBodySystem)?.name} Symptoms`
                    : 'Common Symptoms'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {getRecommendedSymptoms().map(symptom => (
                    <motion.button
                      key={symptom}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleSymptom(symptom)}
                      className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm
                        text-slate-700 hover:border-medical-primary hover:text-medical-primary 
                        hover:bg-medical-blue-50 transition-all"
                    >
                      + {symptom}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Selected Count */}
              {selectedSymptoms.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-medical-blue-50 rounded-xl p-3 flex items-center justify-between"
                >
                  <span className="text-sm text-slate-600">
                    {selectedSymptoms.length} symptom{selectedSymptoms.length !== 1 ? 's' : ''} selected
                  </span>
                  <button
                    onClick={() => setSelectedSymptoms([])}
                    className="text-sm text-red-500 hover:text-red-600"
                  >
                    Clear all
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {/* Symptom Summary */}
              <Card className="bg-slate-50 border-slate-200">
                <p className="text-sm font-medium text-slate-700 mb-2">Selected Symptoms</p>
                <div className="flex flex-wrap gap-2">
                  {selectedSymptoms.map(symptom => (
                    <span
                      key={symptom}
                      className="px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs text-slate-600"
                    >
                      {symptom}
                    </span>
                  ))}
                </div>
              </Card>

              {/* Severity */}
              <div>
                <p className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-medical-primary" />
                  How severe are your symptoms?
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {severityLevels.map(level => (
                    <motion.button
                      key={level.value}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSeverity(level.value)}
                      className={`py-4 rounded-xl text-sm font-medium transition-all ${
                        severity === level.value
                          ? `${level.color} ring-2 ring-offset-2 ring-medical-primary shadow-md`
                          : 'bg-white border border-slate-200 text-slate-600 hover:border-medical-primary/50'
                      }`}
                    >
                      <div className="text-lg mb-1">
                        {level.value === 'mild' && '😊'}
                        {level.value === 'moderate' && '😐'}
                        {level.value === 'severe' && '😣'}
                      </div>
                      {level.label}
                    </motion.button>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  {severity === 'mild' && 'Symptoms are noticeable but don\'t interfere with daily activities'}
                  {severity === 'moderate' && 'Symptoms affect your ability to perform some daily activities'}
                  {severity === 'severe' && 'Symptoms significantly impact daily activities or require immediate attention'}
                </p>
              </div>

              {/* Duration */}
              <div>
                <p className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-medical-primary" />
                  How long have you had these symptoms?
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {durationOptions.map(option => (
                    <motion.button
                      key={option.value}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setDuration(option.value)}
                      className={`py-3 px-4 rounded-xl text-sm font-medium transition-all text-left flex items-center gap-3 ${
                        duration === option.value
                          ? 'bg-medical-primary text-white shadow-md'
                          : 'bg-white border border-slate-200 text-slate-600 hover:border-medical-primary/50'
                      }`}
                    >
                      <Clock className={`w-4 h-4 ${duration === option.value ? 'text-white' : 'text-slate-400'}`} />
                      {option.label}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Temperature */}
              <div>
                <p className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
                  <Thermometer className="w-4 h-4 text-medical-primary" />
                  Body Temperature (optional)
                </p>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    min="95"
                    max="110"
                    placeholder="98.6"
                    value={temperature}
                    onChange={(e) => setTemperature(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 pr-12
                      focus:outline-none focus:ring-2 focus:ring-medical-primary/20 focus:border-medical-primary"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">°F</span>
                </div>
                {temperature && parseFloat(temperature) > 99.5 && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-amber-600 mt-2 flex items-center gap-1"
                  >
                    <AlertCircle className="w-4 h-4" />
                    Elevated temperature detected
                  </motion.p>
                )}
              </div>

              {/* Additional Notes */}
              <div>
                <p className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-medical-primary" />
                  Additional Notes (optional)
                </p>
                <textarea
                  placeholder="Describe any other symptoms or concerns..."
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  rows={3}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3
                    focus:outline-none focus:ring-2 focus:ring-medical-primary/20 focus:border-medical-primary
                    resize-none text-sm"
                />
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <Card className="bg-gradient-to-br from-medical-blue-50 to-medical-green-50 border-2 border-medical-primary/20">
                <div className="flex items-center gap-3 mb-4">
                  <motion.div 
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                    className="w-12 h-12 bg-medical-primary rounded-xl flex items-center justify-center"
                  >
                    <Sparkles className="w-6 h-6 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="font-bold text-slate-800">AI Analysis Ready</h3>
                    <p className="text-sm text-slate-500">Review your symptoms before submitting</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start justify-between py-3 border-b border-slate-200/50">
                    <span className="text-sm text-slate-600">Symptoms</span>
                    <span className="text-sm font-medium text-slate-800 text-right max-w-[60%]">
                      {selectedSymptoms.length > 0 ? selectedSymptoms.join(', ') : 'None selected'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-slate-200/50">
                    <span className="text-sm text-slate-600">Severity</span>
                    <span className={`text-sm font-medium capitalize px-2 py-1 rounded-lg ${
                      severity === 'mild' ? 'bg-green-100 text-green-700' :
                      severity === 'moderate' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {severity} {severity === 'mild' && '😊'} {severity === 'moderate' && '😐'} {severity === 'severe' && '😣'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-slate-200/50">
                    <span className="text-sm text-slate-600">Duration</span>
                    <span className="text-sm font-medium text-slate-800">
                      {durationOptions.find(d => d.value === duration)?.label}
                    </span>
                  </div>
                  {temperature && (
                    <div className="flex items-center justify-between py-3 border-b border-slate-200/50">
                      <span className="text-sm text-slate-600">Temperature</span>
                      <span className={`text-sm font-medium ${parseFloat(temperature) > 99.5 ? 'text-amber-600' : 'text-slate-800'}`}>
                        {temperature}°F
                      </span>
                    </div>
                  )}
                  {additionalNotes && (
                    <div className="py-3">
                      <span className="text-sm text-slate-600 block mb-2">Additional Notes</span>
                      <p className="text-sm text-slate-700 bg-white/50 rounded-lg p-2">
                        {additionalNotes}
                      </p>
                    </div>
                  )}
                </div>
              </Card>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center shrink-0">
                    <AlertCircle className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-amber-800">Important Notice</p>
                    <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                      This AI analysis is for informational purposes only and should not replace professional medical advice. 
                      If you're experiencing severe symptoms, chest pain, difficulty breathing, or other emergency symptoms, 
                      please seek immediate medical attention or call emergency services.
                    </p>
                  </div>
                </div>
              </div>

              {/* Data Privacy Note */}
              <div className="flex items-center gap-2 text-xs text-slate-400 px-2">
                <Shield className="w-4 h-4" />
                <span>Your health data is encrypted and secure</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="fixed bottom-20 left-0 right-0 px-4">
        <div className="max-w-md mx-auto flex items-center gap-3">
          {step > 1 && (
            <Button
              variant="outline"
              size="lg"
              onClick={() => setStep(step - 1)}
              className="flex-1"
            >
              Back
            </Button>
          )}
          <Button
            variant="primary"
            size="lg"
            loading={isAnalyzing}
            disabled={step === 1 && selectedSymptoms.length === 0}
            onClick={() => step < 3 ? setStep(step + 1) : handleAnalyze()}
            className={step > 1 ? 'flex-[2]' : 'flex-1'}
          >
            {step === 3 ? (isAnalyzing ? 'Analyzing...' : 'Analyze Symptoms') : 'Continue'}
            {!isAnalyzing && <ArrowRight className="w-5 h-5" />}
          </Button>
        </div>
      </div>
    </div>
  )
}
