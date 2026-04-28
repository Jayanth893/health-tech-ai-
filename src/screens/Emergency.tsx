import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Phone, 
  MapPin, 
  Truck, 
  Siren,
  AlertTriangle,
  Heart,
  Shield,
  Navigation,
  Clock,
  ChevronRight,
  User,
  X,
  Share2,
  AlertCircle,
  Flame,
  Droplets,
  Zap
} from 'lucide-react'
import Header from '../components/Header'
import Card from '../components/Card'
import Button from '../components/Button'

const emergencyContacts = [
  { name: 'Emergency Services', number: '911', icon: Siren, color: 'bg-red-500', priority: 1 },
  { name: 'Ambulance', number: '102', icon: Truck, color: 'bg-red-600', priority: 2 },
  { name: 'Poison Control', number: '1-800-222-1222', icon: Shield, color: 'bg-orange-500', priority: 3 },
  { name: 'Fire Department', number: '101', icon: Flame, color: 'bg-orange-600', priority: 4 },
]

const urgentWarnings = [
  { id: 1, type: 'Chest Pain', icon: Heart, color: 'bg-red-100 text-red-600', description: 'Call 911 immediately if experiencing chest pain or pressure' },
  { id: 2, type: 'Difficulty Breathing', icon: Zap, color: 'bg-orange-100 text-orange-600', description: 'Seek immediate help for severe breathing problems' },
  { id: 3, type: 'Severe Bleeding', icon: Droplets, color: 'bg-red-100 text-red-600', description: 'Apply pressure and call emergency services' },
  { id: 4, type: 'Stroke Symptoms', icon: AlertCircle, color: 'bg-purple-100 text-purple-600', description: 'FAST: Face drooping, Arm weakness, Speech difficulty, Time to call' },
]

const nearbyHospitals = [
  { 
    name: 'City General Hospital', 
    address: '123 Health Street, Medical District',
    distance: '1.2 km', 
    time: '5 min',
    rating: 4.5, 
    open: true,
    emergency: true,
  },
  { 
    name: 'St. Mary\'s Medical Center', 
    address: '456 Care Avenue, Downtown',
    distance: '2.8 km', 
    time: '12 min',
    rating: 4.8, 
    open: true,
    emergency: true,
  },
  { 
    name: 'Community Health Clinic', 
    address: '789 Wellness Blvd, Suburb',
    distance: '4.5 km', 
    time: '18 min',
    rating: 4.2, 
    open: false,
    emergency: false,
  },
]

interface PersonalContact {
  name: string
  relation: string
  phone: string
}

const initialPersonalContacts: PersonalContact[] = [
  { name: 'Dr. Sarah Johnson', relation: 'Primary Doctor', phone: '+1 (555) 123-4567' },
  { name: 'Jane Doe', relation: 'Spouse', phone: '+1 (555) 987-6543' },
]

export default function Emergency() {
  const [sosPressed, setSosPressed] = useState(false)
  const [sosCountdown, setSosCountdown] = useState(3)
  const [showSOSModal, setShowSOSModal] = useState(false)
  const [showWarningModal, setShowWarningModal] = useState(false)
  const [selectedWarning, setSelectedWarning] = useState<typeof urgentWarnings[0] | null>(null)
  const [locationShared, setLocationShared] = useState(false)
  const [showAddContactModal, setShowAddContactModal] = useState(false)
  const [personalContacts, setPersonalContacts] = useState<PersonalContact[]>(initialPersonalContacts)
  const [newContact, setNewContact] = useState({ name: '', relation: '', phone: '' })
  
  const sosTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const handleSOSPress = () => {
    setSosPressed(true)
    setSosCountdown(3)
    
    countdownRef.current = setInterval(() => {
      setSosCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdownRef.current!)
          triggerSOS()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleSOSRelease = () => {
    setSosPressed(false)
    if (countdownRef.current) {
      clearInterval(countdownRef.current)
    }
    setSosCountdown(3)
  }

  const triggerSOS = () => {
    setShowSOSModal(true)
    setSosPressed(false)
    // In a real app, this would:
    // - Call emergency services
    // - Send location to contacts
    // - Alert emergency services
    window.location.href = 'tel:911'
  }

  const handleCall = (number: string) => {
    window.location.href = `tel:${number}`
  }

  const handleShareLocation = () => {
    setLocationShared(true)
    // In a real app, this would share location with emergency contacts
    setTimeout(() => setLocationShared(false), 3000)
  }

  const handleWarningClick = (warning: typeof urgentWarnings[0]) => {
    setSelectedWarning(warning)
    setShowWarningModal(true)
  }

  const handleAddContact = () => {
    if (newContact.name && newContact.relation && newContact.phone) {
      setPersonalContacts([...personalContacts, newContact])
      setNewContact({ name: '', relation: '', phone: '' })
      setShowAddContactModal(false)
    }
  }

  useEffect(() => {
    return () => {
      if (countdownRef.current) clearInterval(countdownRef.current)
      if (sosTimerRef.current) clearTimeout(sosTimerRef.current)
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <Header title="Emergency Support" />

      <div className="px-4 py-4 space-y-4">
        {/* SOS Button with Long Press */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white border-0">
            <div className="text-center">
              <motion.div 
                className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer"
                whileTap={{ scale: 0.95 }}
                onMouseDown={handleSOSPress}
                onMouseUp={handleSOSRelease}
                onMouseLeave={handleSOSRelease}
                onTouchStart={handleSOSPress}
                onTouchEnd={handleSOSRelease}
              >
                <AnimatePresence mode="wait">
                  {sosPressed ? (
                    <motion.div
                      key="countdown"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      className="text-4xl font-bold"
                    >
                      {sosCountdown}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="siren"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                    >
                      <Siren className="w-12 h-12" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
              <h2 className="text-2xl font-bold mb-2">SOS Emergency</h2>
              <p className="text-white/80 text-sm mb-4">
                {sosPressed ? 'Keep holding to activate...' : 'Hold for 3 seconds to call 911'}
              </p>
              <Button
                onClick={triggerSOS}
                variant="outline"
                size="lg"
                fullWidth
                className="bg-white text-red-600 border-white hover:bg-white/90"
              >
                <Siren className="w-5 h-5" />
                TAP TO CALL 911
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Urgent Warning Alerts */}
        <div>
          <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            Urgent Warning Alerts
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {urgentWarnings.map((warning) => (
              <motion.div
                key={warning.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleWarningClick(warning)}
              >
                <Card className={`cursor-pointer hover:shadow-md transition-shadow ${warning.color}`}>
                  <div className="text-center p-3">
                    <warning.icon className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm font-semibold">{warning.type}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button 
            variant="outline" 
            onClick={handleShareLocation}
            className="flex items-center justify-center gap-2"
          >
            <Share2 className="w-4 h-4" />
            {locationShared ? 'Location Shared!' : 'Share Location'}
          </Button>
          <Button 
            variant="outline"
            onClick={() => window.location.href = 'tel:911'}
            className="flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4" />
            Quick Call 911
          </Button>
        </div>

        {/* Emergency Warning */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-amber-800">Important</p>
              <p className="text-xs text-amber-700 mt-1">
                Only use the SOS button for life-threatening emergencies. 
                For non-emergency medical advice, use the AI chatbot or symptom checker.
              </p>
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div>
          <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <Phone className="w-5 h-5 text-medical-primary" />
            Emergency Contacts
          </h3>
          <div className="grid grid-cols-1 gap-3">
            {emergencyContacts.map((contact, index) => (
              <motion.div
                key={contact.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card 
                  onClick={() => handleCall(contact.number)}
                  className="flex items-center justify-between cursor-pointer hover:border-red-300"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 ${contact.color} rounded-xl flex items-center justify-center`}>
                      <contact.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800">{contact.name}</h4>
                      <p className="text-lg font-bold text-red-600">{contact.number}</p>
                    </div>
                  </div>
                  <button className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Nearby Hospitals */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-medical-primary" />
              Nearby Hospitals
            </h3>
            <button className="text-sm text-medical-primary flex items-center gap-1">
              <Navigation className="w-4 h-4" />
              View Map
            </button>
          </div>
          <div className="space-y-3">
            {nearbyHospitals.map((hospital, index) => (
              <motion.div
                key={hospital.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <Card className={hospital.emergency ? 'border-l-4 border-l-red-500' : ''}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-medical-blue-100 text-medical-primary rounded-xl flex items-center justify-center">
                        <Heart className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800">{hospital.name}</h4>
                        {hospital.emergency && (
                          <span className="text-xs text-red-600 font-medium flex items-center gap-1">
                            <Siren className="w-3 h-3" />
                            24/7 Emergency
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-medical-green-100 text-medical-green-700 text-xs rounded-full font-medium">
                      ★ {hospital.rating}
                    </span>
                  </div>
                  
                  <p className="text-sm text-slate-500 mb-3">{hospital.address}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1 text-slate-600">
                        <Navigation className="w-4 h-4" />
                        {hospital.distance}
                      </span>
                      <span className="flex items-center gap-1 text-slate-600">
                        <Clock className="w-4 h-4" />
                        {hospital.time}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        hospital.open ? 'bg-medical-green-100 text-medical-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {hospital.open ? 'Open' : 'Closed'}
                      </span>
                    </div>
                    <button className="flex items-center gap-1 text-sm text-medical-primary">
                      Directions
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Personal Emergency Contacts */}
        <div>
          <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <User className="w-5 h-5 text-medical-primary" />
            Your Emergency Contacts
          </h3>
          <div className="space-y-2">
            {personalContacts.map((contact, index) => (
              <Card 
                key={index}
                onClick={() => handleCall(contact.phone)}
                className="flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-slate-500" />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-800">{contact.name}</h4>
                    <p className="text-xs text-slate-500">{contact.relation}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-600">{contact.phone}</span>
                  <button className="w-10 h-10 bg-medical-green-100 text-medical-secondary rounded-xl flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
          <button 
            onClick={() => setShowAddContactModal(true)}
            className="w-full mt-3 py-3 border-2 border-dashed border-slate-300 rounded-xl text-slate-500 hover:border-medical-primary hover:text-medical-primary transition-colors"
          >
            + Add Emergency Contact
          </button>
        </div>
      </div>

      {/* SOS Confirmation Modal */}
      <AnimatePresence>
        {showSOSModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-sm text-center"
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Siren className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">SOS Activated!</h3>
              <p className="text-slate-600 mb-4">
                Emergency services have been contacted. Help is on the way.
              </p>
              <Button fullWidth onClick={() => setShowSOSModal(false)}>
                Got It
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Warning Detail Modal */}
      <AnimatePresence>
        {showWarningModal && selectedWarning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowWarningModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-sm"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 ${selectedWarning.color} rounded-xl flex items-center justify-center`}>
                    <selectedWarning.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">{selectedWarning.type}</h3>
                </div>
                <button onClick={() => setShowWarningModal(false)}>
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>
              <p className="text-slate-600 mb-6">{selectedWarning.description}</p>
              <Button fullWidth onClick={() => { setShowWarningModal(false); window.location.href = 'tel:911' }}>
                <Phone className="w-4 h-4 mr-2" />
                Call 911 Now
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Contact Modal */}
      <AnimatePresence>
        {showAddContactModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowAddContactModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-sm"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-medical-primary rounded-xl flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">Add Emergency Contact</h3>
                </div>
                <button onClick={() => setShowAddContactModal(false)}>
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={newContact.name}
                    onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                    placeholder="Enter contact name"
                    className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-medical-primary focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Relationship</label>
                  <input
                    type="text"
                    value={newContact.relation}
                    onChange={(e) => setNewContact({ ...newContact, relation: e.target.value })}
                    placeholder="e.g., Spouse, Parent, Friend"
                    className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-medical-primary focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={newContact.phone}
                    onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                    placeholder="e.g., +1 (555) 123-4567"
                    className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-medical-primary focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => setShowAddContactModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  fullWidth
                  onClick={handleAddContact}
                  disabled={!newContact.name || !newContact.relation || !newContact.phone}
                >
                  Add Contact
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
