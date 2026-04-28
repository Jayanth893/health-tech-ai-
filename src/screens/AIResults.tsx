import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import { 
  AlertTriangle, 
  CheckCircle, 
  Stethoscope, 
  MapPin, 
  Phone, 
  ChevronDown,
  Shield,
  Sparkles,
  RefreshCw,
  Truck,
  Star,
  Navigation,
  X,
  AlertCircle,
  Bot,
  Pill
} from 'lucide-react'
import Header from '../components/Header'
import Card from '../components/Card'
import Button from '../components/Button'

// Types
interface SymptomData {
  symptoms: string[]
  severity: string
  duration: string
  temperature?: string
  notes?: string
}

interface Condition {
  name: string
  probability: string
  match: number
  severity: 'mild' | 'moderate' | 'severe'
  symptoms: string[]
  description: string
  precautions: string[]
  recommendedAction: string
  whenToSeeDoctor: string
}

const conditionDatabase: Record<string, Condition[]> = {
  mild: [
    {
      name: 'Common Cold',
      probability: 'High (85%)',
      match: 85,
      severity: 'mild',
      symptoms: ['Headache', 'Fatigue', 'Sore Throat', 'Runny Nose'],
      description: 'A viral infection of your nose and throat (upper respiratory tract). Usually resolves within 7-10 days.',
      precautions: ['Rest and stay hydrated', 'Take over-the-counter pain relievers', 'Use a humidifier or take steam', 'Gargle with warm salt water'],
      recommendedAction: 'Self-care at home with rest and fluids',
      whenToSeeDoctor: 'If symptoms persist beyond 10 days or worsen'
    },
    {
      name: 'Seasonal Allergies',
      probability: 'Medium (45%)',
      match: 45,
      severity: 'mild',
      symptoms: ['Runny Nose', 'Sneezing', 'Itchy Eyes', 'Congestion'],
      description: 'An allergic response causing sneezing, congestion, and itchy eyes due to pollen, dust, or other allergens.',
      precautions: ['Avoid known allergens', 'Use antihistamines', 'Keep windows closed during high pollen', 'Use air purifiers'],
      recommendedAction: 'Take allergy medication and avoid triggers',
      whenToSeeDoctor: 'If symptoms interfere with daily activities or medication is ineffective'
    },
    {
      name: 'Tension Headache',
      probability: 'Medium (40%)',
      match: 40,
      severity: 'mild',
      symptoms: ['Headache', 'Fatigue', 'Neck Pain'],
      description: 'The most common type of headache, often caused by stress, muscle tension, or poor posture.',
      precautions: ['Rest in a quiet, dark room', 'Apply warm or cold compress', 'Practice relaxation techniques', 'Maintain good posture'],
      recommendedAction: 'Pain relievers and stress management',
      whenToSeeDoctor: 'If headaches become frequent or severe'
    }
  ],
  moderate: [
    {
      name: 'Influenza (Flu)',
      probability: 'High (75%)',
      match: 75,
      severity: 'moderate',
      symptoms: ['Fever', 'Body Aches', 'Chills', 'Fatigue', 'Cough'],
      description: 'A viral infection that attacks your respiratory system. More severe than a common cold.',
      precautions: ['Rest and drink plenty of fluids', 'Take antiviral medication if prescribed', 'Monitor temperature', 'Isolate to prevent spread'],
      recommendedAction: 'Rest, fluids, and possibly antiviral medication',
      whenToSeeDoctor: 'Immediately if difficulty breathing, chest pain, or high fever persists'
    },
    {
      name: 'Bronchitis',
      probability: 'Medium (50%)',
      match: 50,
      severity: 'moderate',
      symptoms: ['Cough', 'Chest Congestion', 'Fatigue', 'Shortness of Breath'],
      description: 'Inflammation of the bronchial tubes, causing persistent cough and mucus production.',
      precautions: ['Stay hydrated', 'Use a humidifier', 'Avoid smoke and irritants', 'Get plenty of rest'],
      recommendedAction: 'Rest and symptom management',
      whenToSeeDoctor: 'If cough lasts more than 3 weeks or you have fever'
    },
    {
      name: 'Gastroenteritis',
      probability: 'Medium (45%)',
      match: 45,
      severity: 'moderate',
      symptoms: ['Nausea', 'Vomiting', 'Diarrhea', 'Stomach Pain'],
      description: 'Inflammation of the stomach and intestines, commonly called stomach flu.',
      precautions: ['Stay hydrated with clear fluids', 'Eat bland foods', 'Rest', 'Avoid dairy and fatty foods'],
      recommendedAction: 'Hydration and rest',
      whenToSeeDoctor: 'If severe dehydration, blood in stool, or symptoms persist beyond 2 days'
    }
  ],
  severe: [
    {
      name: 'Pneumonia',
      probability: 'High (80%)',
      match: 80,
      severity: 'severe',
      symptoms: ['High Fever', 'Severe Cough', 'Shortness of Breath', 'Chest Pain', 'Fatigue'],
      description: 'Serious infection of the lungs that can be life-threatening, especially in older adults.',
      precautions: ['Seek immediate medical attention', 'Do not delay treatment', 'Rest while waiting for care', 'Stay hydrated if possible'],
      recommendedAction: 'EMERGENCY: Seek immediate medical care',
      whenToSeeDoctor: 'IMMEDIATELY - This requires urgent medical attention'
    },
    {
      name: 'Heart Attack Warning Signs',
      probability: 'High (70%)',
      match: 70,
      severity: 'severe',
      symptoms: ['Chest Pain', 'Shortness of Breath', 'Nausea', 'Dizziness', 'Cold Sweat'],
      description: 'Warning signs of a possible heart attack. This is a medical emergency requiring immediate attention.',
      precautions: ['Call emergency services immediately', 'Chew aspirin if not allergic', 'Stay calm and sit down', 'Unlock doors for paramedics'],
      recommendedAction: 'EMERGENCY: Call 911 or emergency services NOW',
      whenToSeeDoctor: 'IMMEDIATELY - This is a life-threatening emergency'
    },
    {
      name: 'Severe Infection/Sepsis',
      probability: 'Medium (55%)',
      match: 55,
      severity: 'severe',
      symptoms: ['High Fever', 'Confusion', 'Rapid Heartbeat', 'Difficulty Breathing', 'Extreme Weakness'],
      description: 'A life-threatening response to infection that can lead to tissue damage and organ failure.',
      precautions: ['Seek emergency care immediately', 'Do not wait', 'Monitor vital signs if possible', 'Have someone stay with you'],
      recommendedAction: 'EMERGENCY: Go to emergency room immediately',
      whenToSeeDoctor: 'IMMEDIATELY - This is a medical emergency'
    }
  ]
}

const nearbyHospitals = [
  { 
    name: 'City General Hospital', 
    distance: '1.2 km', 
    rating: 4.5, 
    open: true,
    emergency: true,
    address: '123 Main Street',
    phone: '555-0123'
  },
  { 
    name: 'Medical Care Center', 
    distance: '2.5 km', 
    rating: 4.2, 
    open: true,
    emergency: false,
    address: '456 Oak Avenue',
    phone: '555-0456'
  },
  { 
    name: 'Health First Clinic', 
    distance: '3.8 km', 
    rating: 4.0, 
    open: false,
    emergency: false,
    address: '789 Pine Road',
    phone: '555-0789'
  },
]

export default function AIResults() {
  const navigate = useNavigate()
  const location = useLocation()
  const [showDisclaimer, setShowDisclaimer] = useState(true)
  const [expandedCondition, setExpandedCondition] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  
  // Get symptom data from navigation state
  const symptomData = location.state as SymptomData | undefined
  const severity = symptomData?.severity || 'moderate'
  const userSymptoms = symptomData?.symptoms || []
  
  // Get conditions based on severity
  const possibleConditions = conditionDatabase[severity as keyof typeof conditionDatabase] || conditionDatabase.moderate
  
  useEffect(() => {
    // Simulate AI analysis loading
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])
  
  const isEmergency = severity === 'severe'
  const severityBg = severity === 'mild' ? 'bg-green-50' : severity === 'moderate' ? 'bg-amber-50' : 'bg-red-50'
  const severityText = severity === 'mild' ? 'text-green-700' : severity === 'moderate' ? 'text-amber-700' : 'text-red-700'
  const severityBorder = severity === 'mild' ? 'border-green-200' : severity === 'moderate' ? 'border-amber-200' : 'border-red-200'

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <Header title="AI Analysis Results" showNotification />

      <div className="px-4 py-4 space-y-4">
        {/* Loading State */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 bg-medical-primary/10 rounded-full flex items-center justify-center mb-4"
            >
              <Sparkles className="w-8 h-8 text-medical-primary" />
            </motion.div>
            <p className="text-slate-600 font-medium">Analyzing your symptoms...</p>
            <p className="text-slate-400 text-sm mt-1">This may take a moment</p>
          </div>
        ) : (
          <>
            {/* Emergency Alert for Severe Symptoms */}
            {isEmergency && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-600 text-white rounded-xl p-4 shadow-lg border-2 border-red-700"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Truck className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <AlertCircle className="w-5 h-5" />
                      Emergency Alert
                    </h3>
                    <p className="text-white/90 text-sm mt-1">
                      Your symptoms indicate a potentially serious condition. Please seek immediate medical attention.
                    </p>
                    <div className="flex gap-2 mt-3">
                      <Button
                        variant="primary"
                        size="sm"
                        className="bg-white text-red-600 hover:bg-white/90"
                        onClick={() => navigate('/emergency')}
                      >
                        <Phone className="w-4 h-4 mr-1" />
                        Call Emergency
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-white/30 text-white hover:bg-white/10"
                        onClick={() => navigate('/emergency')}
                      >
                        <MapPin className="w-4 h-4 mr-1" />
                        Find Hospital
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Medical Disclaimer */}
            {showDisclaimer && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`${severityBg} border ${severityBorder} rounded-xl p-4`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 ${severity === 'severe' ? 'bg-red-100' : 'bg-amber-100'} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <AlertCircle className={`w-5 h-5 ${severityText}`} />
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-bold ${severityText}`}>Medical Disclaimer</p>
                    <p className={`text-xs ${severity === 'severe' ? 'text-red-700' : 'text-amber-700'} mt-1 leading-relaxed`}>
                      This app does not replace professional medical advice. The AI analysis is for informational purposes only. 
                      Always consult a qualified healthcare provider for diagnosis and treatment.
                    </p>
                  </div>
                  <button 
                    onClick={() => setShowDisclaimer(false)}
                    className={`text-slate-400 hover:text-slate-600`}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* AI Analysis Header */}
            <Card className={`bg-gradient-to-br ${
              isEmergency 
                ? 'from-red-600 to-red-700' 
                : severity === 'moderate'
                ? 'from-amber-500 to-orange-600'
                : 'from-medical-primary to-medical-accent'
            } text-white`}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Sparkles className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold">AI Analysis Complete</h2>
                  <p className="text-white/80 text-sm">
                    {userSymptoms.length > 0 && `Based on: ${userSymptoms.slice(0, 3).join(', ')}${userSymptoms.length > 3 ? '...' : ''}`}
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/20 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-white/70" />
                    <span className="text-sm text-white/80">AI Confidence: 92%</span>
                  </div>
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${
                    severity === 'mild' ? 'bg-green-500/30' :
                    severity === 'moderate' ? 'bg-amber-500/30' :
                    'bg-red-500/30'
                  }`}>
                    <AlertCircle className="w-4 h-4" />
                    <span className="text-sm font-medium capitalize">{severity} Severity</span>
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/symptom-checker')}
                  className="flex items-center gap-1 text-sm text-white/90 hover:text-white"
                >
                  <RefreshCw className="w-4 h-4" />
                  Check Again
                </button>
              </div>
            </Card>

            {/* Possible Conditions */}
            <div>
              <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-medical-primary" />
                Possible Conditions
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-medium ${
                  severity === 'mild' ? 'bg-green-100 text-green-700' :
                  severity === 'moderate' ? 'bg-amber-100 text-amber-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {possibleConditions.length} found
                </span>
              </h3>
              <div className="space-y-3">
                {possibleConditions.map((condition, index) => (
                  <motion.div
                    key={condition.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card 
                      onClick={() => setExpandedCondition(expandedCondition === index ? null : index)}
                      className={`cursor-pointer transition-all ${
                        expandedCondition === index ? 'ring-2 ring-medical-primary shadow-md' : 'hover:shadow-md'
                      } ${
                        condition.severity === 'severe' ? 'border-red-300' :
                        condition.severity === 'moderate' ? 'border-amber-300' :
                        ''
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-slate-800">{condition.name}</h4>
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                              condition.severity === 'mild' ? 'bg-green-100 text-green-700' :
                              condition.severity === 'moderate' ? 'bg-amber-100 text-amber-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {condition.severity.charAt(0).toUpperCase() + condition.severity.slice(1)}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500">{condition.description}</p>
                          <div className="mt-2 flex flex-wrap gap-1">
                            {condition.symptoms.slice(0, 3).map(symptom => (
                              <span key={symptom} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                                {symptom}
                              </span>
                            ))}
                            {condition.symptoms.length > 3 && (
                              <span className="text-xs text-slate-400">+{condition.symptoms.length - 3} more</span>
                            )}
                          </div>
                        </div>
                        <div className="text-right ml-3">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            condition.match >= 70 ? 'bg-green-100 text-green-700' :
                            condition.match >= 40 ? 'bg-amber-100 text-amber-700' :
                            'bg-slate-100 text-slate-600'
                          }`}>
                            <span className="text-sm font-bold">{condition.match}%</span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">match</p>
                        </div>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="mt-3">
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${condition.match}%` }}
                            transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
                            className={`h-full rounded-full ${
                              condition.match >= 70 ? 'bg-medical-secondary' :
                              condition.match >= 40 ? 'bg-amber-500' :
                              'bg-slate-400'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Expandable Details */}
                      <AnimatePresence>
                        {expandedCondition === index && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-4 pt-4 border-t border-slate-200 space-y-3"
                          >
                            <div>
                              <p className="text-xs font-medium text-slate-700 mb-2 flex items-center gap-1">
                                <CheckCircle className="w-3 h-3 text-medical-secondary" />
                                Recommended Action
                              </p>
                              <p className={`text-sm ${
                                condition.severity === 'severe' ? 'text-red-600 font-medium' : 'text-slate-600'
                              }`}>
                                {condition.recommendedAction}
                              </p>
                            </div>
                            
                            <div>
                              <p className="text-xs font-medium text-slate-700 mb-2 flex items-center gap-1">
                                <AlertCircle className="w-3 h-3 text-amber-500" />
                                When to See a Doctor
                              </p>
                              <p className="text-sm text-slate-600">{condition.whenToSeeDoctor}</p>
                            </div>

                            <div>
                              <p className="text-xs font-medium text-slate-700 mb-2 flex items-center gap-1">
                                <Shield className="w-3 h-3 text-medical-primary" />
                                Precautions
                              </p>
                              <ul className="space-y-1">
                                {condition.precautions.map((precaution, pIndex) => (
                                  <li key={pIndex} className="text-sm text-slate-600 flex items-start gap-2">
                                    <span className="w-1 h-1 bg-medical-primary rounded-full mt-2 flex-shrink-0" />
                                    {precaution}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Expand Button */}
                      <div className="mt-3 flex items-center justify-center">
                        <ChevronDown 
                          className={`w-5 h-5 text-slate-400 transition-transform ${
                            expandedCondition === index ? 'rotate-180' : ''
                          }`} 
                        />
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* General Precautions */}
            <Card>
              <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-medical-secondary" />
                General Precautions
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="w-1.5 h-1.5 bg-medical-secondary rounded-full mt-2 flex-shrink-0" />
                  Rest and stay hydrated
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="w-1.5 h-1.5 bg-medical-secondary rounded-full mt-2 flex-shrink-0" />
                  Monitor your symptoms closely
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="w-1.5 h-1.5 bg-medical-secondary rounded-full mt-2 flex-shrink-0" />
                  Avoid self-diagnosis and seek professional help
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="w-1.5 h-1.5 bg-medical-secondary rounded-full mt-2 flex-shrink-0" />
                  Keep a record of your symptoms and changes
                </li>
              </ul>
            </Card>

            {/* Doctor Consultation Recommendation */}
            <Card className={`bg-gradient-to-r ${
              isEmergency 
                ? 'from-red-50 to-red-100 border-red-300' 
                : 'from-medical-blue-50 to-medical-green-50 border-medical-primary/20'
            }`}>
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 ${
                  isEmergency ? 'bg-red-100' : 'bg-medical-primary/10'
                } rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <AlertTriangle className={`w-5 h-5 ${
                    isEmergency ? 'text-red-600' : 'text-medical-primary'
                  }`} />
                </div>
                <div className="flex-1">
                  <h3 className={`font-semibold ${
                    isEmergency ? 'text-red-800' : 'text-slate-800'
                  }`}>
                    {isEmergency ? 'Seek Medical Attention Immediately' : 'Consult a Doctor'}
                  </h3>
                  <p className={`text-sm ${
                    isEmergency ? 'text-red-700' : 'text-slate-600'
                  } mt-1`}>
                    {isEmergency 
                      ? 'Your symptoms require immediate professional medical evaluation. Do not delay.'
                      : 'Based on your symptoms, we recommend consulting a healthcare professional for proper diagnosis and treatment.'
                    }
                  </p>
                  <div className="flex gap-2 mt-3">
                    <Button 
                      variant={isEmergency ? 'primary' : 'primary'}
                      size="sm"
                      className={isEmergency ? 'bg-red-600 text-white hover:bg-red-700' : ''}
                      onClick={() => navigate('/chatbot')}
                    >
                      <Bot className="w-4 h-4 mr-1" />
                      Talk to AI Assistant
                    </Button>
                    <Button 
                      variant="outline"
                      size="sm"
                      onClick={() => navigate('/medicine')}
                    >
                      <Pill className="w-4 h-4 mr-1" />
                      Manage Medicines
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Nearby Hospitals */}
            <div>
              <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-medical-primary" />
                Nearby Hospitals
                <span className="ml-2 text-xs text-slate-400 font-normal">Based on your location</span>
              </h3>
              <div className="space-y-2">
                {nearbyHospitals.map((hospital, index) => (
                  <motion.div
                    key={hospital.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <Card className={`flex items-center justify-between ${
                      hospital.emergency ? 'border-red-300 bg-red-50/50' : ''
                    }`}>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-slate-800">{hospital.name}</h4>
                          {hospital.emergency && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                              24/7 Emergency
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {hospital.address}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {hospital.distance} away
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-amber-500" />
                            {hospital.rating}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-xs ${
                            hospital.open ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {hospital.open ? 'Open' : 'Closed'}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-3">
                        <button className="w-10 h-10 bg-medical-primary text-white rounded-xl flex items-center justify-center hover:bg-medical-primary/90 transition-colors">
                          <Phone className="w-4 h-4" />
                        </button>
                        <button className="w-10 h-10 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center hover:bg-slate-200 transition-colors">
                          <Navigation className="w-4 h-4" />
                        </button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Bottom Action */}
      <div className="fixed bottom-20 left-0 right-0 px-4">
        <div className="max-w-md mx-auto">
          <Button
            variant={isEmergency ? 'primary' : 'secondary'}
            fullWidth
            size="lg"
            className={isEmergency ? 'bg-red-600 hover:bg-red-700' : ''}
            onClick={() => navigate('/emergency')}
          >
            {isEmergency ? (
              <>
                <Truck className="w-5 h-5 mr-2" />
                Emergency Services
              </>
            ) : (
              <>
                <Phone className="w-5 h-5 mr-2" />
                Emergency Support
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
