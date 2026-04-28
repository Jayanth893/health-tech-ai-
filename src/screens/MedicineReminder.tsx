import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Plus, 
  Calendar, 
  CheckCircle2, 
  X, 
  Pill, 
  AlertTriangle,
  Sparkles,
  Trash2,
  Edit,
  AlertCircle
} from 'lucide-react'
import Header from '../components/Header'
import Card from '../components/Card'
import Button from '../components/Button'

// Types
interface Medicine {
  id: number
  name: string
  dosage: string
  time: string
  taken: boolean
  type: 'tablet' | 'capsule' | 'liquid' | 'injection'
  frequency: 'Daily' | 'Weekly' | 'As Needed'
  remaining: number
  totalQuantity: number
  notes?: string
}

interface HistoryEntry {
  date: string
  taken: number
  missed: number
  total: number
}

// Smart suggestions for common medicines
const smartSuggestions = [
  { name: 'Vitamin D3', dosage: '1000 IU', frequency: 'Daily' },
  { name: 'Omega-3 Fish Oil', dosage: '1000mg', frequency: 'Daily' },
  { name: 'Multivitamin', dosage: '1 tablet', frequency: 'Daily' },
  { name: 'Paracetamol', dosage: '500mg', frequency: 'As Needed' },
  { name: 'Ibuprofen', dosage: '400mg', frequency: 'As Needed' },
  { name: 'Vitamin C', dosage: '500mg', frequency: 'Daily' },
  { name: 'Calcium', dosage: '600mg', frequency: 'Daily' },
  { name: 'Probiotics', dosage: '1 capsule', frequency: 'Daily' },
]


export default function MedicineReminder() {
  const [showAddModal, setShowAddModal] = useState(false)
  const [medicineList, setMedicineList] = useState<Medicine[]>([])
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [activeTab, setActiveTab] = useState<'today' | 'history'>('today')
  const [showMissedAlert, setShowMissedAlert] = useState(false)
  const [showRefillAlert, setShowRefillAlert] = useState(false)
  const [selectedFrequency, setSelectedFrequency] = useState('Daily')
  const [selectedType, setSelectedType] = useState('tablet')
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null)
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    time: '',
    quantity: '30',
    notes: ''
  })

  // Load from localStorage on mount
  useEffect(() => {
    const savedMedicines = localStorage.getItem('healthmate_medicines')
    const savedHistory = localStorage.getItem('healthmate_medicine_history')
    
    if (savedMedicines) {
      setMedicineList(JSON.parse(savedMedicines))
    } else {
      // Initialize with sample data if empty
      setMedicineList([
        {
          id: 1,
          name: 'Vitamin D3',
          dosage: '1000 IU',
          time: '08:00',
          taken: false,
          type: 'tablet',
          frequency: 'Daily',
          remaining: 15,
          totalQuantity: 30
        },
        {
          id: 2,
          name: 'Omega-3 Fish Oil',
          dosage: '1000mg',
          time: '14:00',
          taken: false,
          type: 'capsule',
          frequency: 'Daily',
          remaining: 23,
          totalQuantity: 30
        }
      ])
    }
    
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory))
    }
  }, [])

  // Save to localStorage whenever medicines change
  useEffect(() => {
    if (medicineList.length > 0) {
      localStorage.setItem('healthmate_medicines', JSON.stringify(medicineList))
    }
  }, [medicineList])

  // Check for missed medicines and low stock with AI guidance
  useEffect(() => {
    const now = new Date()
    const currentTime = now.getHours() * 60 + now.getMinutes()
    
    // Check for missed medicines (past time, not taken)
    const missed = medicineList.filter(med => {
      const [hours, minutes] = med.time.split(':').map(Number)
      const medTime = hours * 60 + minutes
      return !med.taken && medTime < currentTime && med.frequency === 'Daily'
    })
    
    if (missed.length > 0) {
      setShowMissedAlert(true)
      // Get AI guidance for missed doses
      missed.forEach(async (med) => {
        try {
          const token = localStorage.getItem('token')
          const response = await fetch('http://localhost:5000/api/ai/missed-dose-analysis', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
              medicineName: med.name,
              scheduledTime: med.time,
              missedTime: now.toISOString(),
              doseNumber: 1
            })
          })
          const data = await response.json()
          if (data.success) {
            console.log(`AI guidance for ${med.name}:`, data.data)
          }
        } catch (error) {
          console.error('Error getting missed dose guidance:', error)
        }
      })
    }
    
    // Check for low stock (less than 7 remaining)
    const lowStock = medicineList.filter(med => med.remaining <= 7)
    if (lowStock.length > 0) {
      setShowRefillAlert(true)
    }
  }, [medicineList])

  const toggleMedicine = (id: number) => {
    setMedicineList(prev => 
      prev.map(med => 
        med.id === id ? { ...med, taken: !med.taken, remaining: med.taken ? med.remaining + 1 : med.remaining - 1 } : med
      )
    )
  }

  const addMedicine = async () => {
    if (!formData.name || !formData.dosage || !formData.time) return
    
    // Get AI-powered optimal timing suggestion
    let suggestedTime = formData.time
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:5000/api/ai/optimal-medicine-time', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          medicineName: formData.name,
          currentSchedule: formData.time
        })
      })

      const data = await response.json()
      if (data.success && data.data.optimalTimes && data.data.optimalTimes.length > 0) {
        suggestedTime = data.data.optimalTimes[0]
      }
    } catch (error) {
      console.error('Error getting optimal medicine time:', error)
    }
    
    const newMedicine: Medicine = {
      id: Date.now(),
      name: formData.name,
      dosage: formData.dosage,
      time: suggestedTime,
      taken: false,
      type: selectedType as any,
      frequency: selectedFrequency as any,
      remaining: parseInt(formData.quantity),
      totalQuantity: parseInt(formData.quantity),
      notes: formData.notes
    }
    
    setMedicineList([...medicineList, newMedicine])
    resetForm()
    setShowAddModal(false)
  }

  const updateMedicine = () => {
    if (!editingMedicine) return
    
    setMedicineList(prev => 
      prev.map(med => 
        med.id === editingMedicine.id 
          ? { 
              ...med, 
              name: formData.name || med.name,
              dosage: formData.dosage || med.dosage,
              time: formData.time || med.time,
              type: selectedType as any,
              frequency: selectedFrequency as any,
              totalQuantity: parseInt(formData.quantity) || med.totalQuantity,
              notes: formData.notes
            } 
          : med
      )
    )
    resetForm()
    setShowAddModal(false)
    setEditingMedicine(null)
  }

  const deleteMedicine = (id: number) => {
    setMedicineList(prev => prev.filter(med => med.id !== id))
  }

  const resetForm = () => {
    setFormData({ name: '', dosage: '', time: '', quantity: '30', notes: '' })
    setSelectedFrequency('Daily')
    setSelectedType('tablet')
  }

  const openEditModal = (medicine: Medicine) => {
    setEditingMedicine(medicine)
    setFormData({
      name: medicine.name,
      dosage: medicine.dosage,
      time: medicine.time,
      quantity: medicine.totalQuantity.toString(),
      notes: medicine.notes || ''
    })
    setSelectedFrequency(medicine.frequency)
    setSelectedType(medicine.type)
    setShowAddModal(true)
  }

  const applySuggestion = (suggestion: typeof smartSuggestions[0]) => {
    setFormData({
      ...formData,
      name: suggestion.name,
      dosage: suggestion.dosage
    })
    setSelectedFrequency(suggestion.frequency as any)
  }

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number)
    const period = hours >= 12 ? 'PM' : 'AM'
    const displayHours = hours % 12 || 12
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`
  }

  const takenCount = medicineList.filter(m => m.taken).length
  const totalCount = medicineList.length
  const missedCount = medicineList.filter(m => !m.taken && m.frequency === 'Daily').length
  const lowStockCount = medicineList.filter(m => m.remaining <= 7).length

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <Header 
        title="Medicine Reminder" 
        showNotification
        rightAction={
          <button 
            onClick={() => {
              resetForm()
              setEditingMedicine(null)
              setShowAddModal(true)
            }}
            className="w-10 h-10 bg-medical-primary text-white rounded-xl flex items-center justify-center"
          >
            <Plus className="w-5 h-5" />
          </button>
        }
      />

      <div className="px-4 py-4 space-y-4">
        {/* Missed Medicine Alert */}
        <AnimatePresence>
          {showMissedAlert && missedCount > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-amber-50 border border-amber-200 rounded-xl p-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-amber-800">Missed Medicines</p>
                  <p className="text-xs text-amber-700 mt-1">
                    You have {missedCount} medicine{missedCount > 1 ? 's' : ''} scheduled for today that haven't been taken yet.
                  </p>
                </div>
                <button 
                  onClick={() => setShowMissedAlert(false)}
                  className="text-amber-600 hover:text-amber-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Refill Alert */}
        <AnimatePresence>
          {showRefillAlert && lowStockCount > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-red-50 border border-red-200 rounded-xl p-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-800">Refill Needed</p>
                  <p className="text-xs text-red-700 mt-1">
                    {lowStockCount} medicine{lowStockCount > 1 ? 's are' : ' is'} running low. Consider refilling soon.
                  </p>
                </div>
                <button 
                  onClick={() => setShowRefillAlert(false)}
                  className="text-red-600 hover:text-red-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {/* Progress Card */}
        <Card className="bg-gradient-to-br from-medical-primary to-medical-accent text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Today's Progress</p>
              <p className="text-2xl font-bold mt-1">{takenCount}/{totalCount} Taken</p>
              <p className="text-white/70 text-xs mt-1">
                {totalCount - takenCount} remaining
              </p>
            </div>
            <div className="w-20 h-20 relative">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="35"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="35"
                  stroke="white"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${totalCount > 0 ? (takenCount / totalCount) * 220 : 0} 220`}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold">
                  {totalCount > 0 ? Math.round((takenCount / totalCount) * 100) : 0}%
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
          {(['today', 'history'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === tab 
                  ? 'bg-white text-medical-primary shadow-sm' 
                  : 'text-slate-500'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'today' ? (
          <div className="space-y-3">
            {medicineList.length === 0 ? (
              <Card className="text-center py-12">
                <Pill className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-800 mb-2">No Medicines Yet</h3>
                <p className="text-sm text-slate-500 mb-4">Add your first medicine to get started</p>
                <Button onClick={() => setShowAddModal(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Medicine
                </Button>
              </Card>
            ) : (
              <>
                {/* Time sections - sorted by time */}
                {medicineList
                  .sort((a, b) => a.time.localeCompare(b.time))
                  .map((medicine, index) => (
                  <motion.div
                    key={medicine.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="mb-2"
                  >
                    <Card className={`flex items-center gap-4 ${
                      medicine.taken ? 'opacity-60 bg-slate-50' : ''
                    } ${
                      medicine.remaining <= 7 ? 'border-amber-300' : ''
                    }`}>
                      <button
                        onClick={() => toggleMedicine(medicine.id)}
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                          medicine.taken 
                            ? 'bg-medical-secondary text-white' 
                            : 'bg-slate-100 text-slate-400 hover:bg-medical-primary hover:text-white'
                        }`}
                      >
                        {medicine.taken ? (
                          <CheckCircle2 className="w-6 h-6" />
                        ) : (
                          <Pill className="w-6 h-6" />
                        )}
                      </button>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className={`font-semibold ${medicine.taken ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                            {medicine.name}
                          </h4>
                          {medicine.remaining <= 7 && (
                            <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded-full">
                              Low Stock
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500">
                          {medicine.dosage} • {medicine.frequency}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-slate-700">{formatTime(medicine.time)}</p>
                        <p className={`text-xs ${medicine.remaining <= 7 ? 'text-amber-600 font-medium' : 'text-slate-400'}`}>
                          {medicine.remaining} left
                        </p>
                      </div>
                      <button 
                        onClick={() => openEditModal(medicine)}
                        className="p-2 text-slate-400 hover:text-slate-600"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </Card>
                  </motion.div>
                ))}
              </>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((day) => (
              <Card key={day.date}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-medical-blue-50 rounded-xl flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-medical-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">{day.date}</p>
                      <p className="text-xs text-slate-500">{day.total} medicines scheduled</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-medical-green-700 font-medium">{day.taken} taken</span>
                      {day.missed > 0 && (
                        <span className="text-sm text-red-600 font-medium">{day.missed} missed</span>
                      )}
                    </div>
                    <div className="w-24 h-2 bg-slate-100 rounded-full mt-1 overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${day.missed > 0 ? 'bg-amber-500' : 'bg-medical-secondary'}`}
                        style={{ width: `${(day.taken / day.total) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Medicine Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center"
            onClick={() => {
              setShowAddModal(false)
              resetForm()
              setEditingMedicine(null)
            }}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="bg-white w-full max-w-md rounded-t-3xl p-6 max-h-[85vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800">
                  {editingMedicine ? 'Edit Medicine' : 'Add Medicine'}
                </h3>
                <button onClick={() => {
                  setShowAddModal(false)
                  resetForm()
                  setEditingMedicine(null)
                }}>
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Smart Suggestions */}
                {!editingMedicine && (
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-1">
                      <Sparkles className="w-4 h-4 text-medical-primary" />
                      Quick Suggestions
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {smartSuggestions.slice(0, 4).map((suggestion) => (
                        <button
                          key={suggestion.name}
                          onClick={() => applySuggestion(suggestion)}
                          className="px-3 py-1.5 bg-medical-blue-50 text-medical-primary rounded-lg text-xs font-medium hover:bg-medical-blue-100 transition-colors"
                        >
                          {suggestion.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">Medicine Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g., Paracetamol"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary/20 focus:border-medical-primary"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">Dosage</label>
                  <input 
                    type="text" 
                    placeholder="e.g., 500mg"
                    value={formData.dosage}
                    onChange={e => setFormData({...formData, dosage: e.target.value})}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary/20 focus:border-medical-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-2 block">Time</label>
                    <input 
                      type="time" 
                      value={formData.time}
                      onChange={e => setFormData({...formData, time: e.target.value})}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary/20 focus:border-medical-primary"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-2 block">Quantity</label>
                    <input 
                      type="number" 
                      placeholder="30"
                      value={formData.quantity}
                      onChange={e => setFormData({...formData, quantity: e.target.value})}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary/20 focus:border-medical-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">Type</label>
                  <div className="grid grid-cols-4 gap-2">
                    {['tablet', 'capsule', 'liquid', 'injection'].map(type => (
                      <button 
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`py-2 px-3 border rounded-xl text-sm capitalize transition-all ${
                          selectedType === type
                            ? 'border-medical-primary bg-medical-primary text-white'
                            : 'border-slate-200 text-slate-600 hover:border-medical-primary'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">Frequency</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Daily', 'Weekly', 'As Needed'].map(freq => (
                      <button 
                        key={freq}
                        onClick={() => setSelectedFrequency(freq)}
                        className={`py-2 px-3 border rounded-xl text-sm transition-all ${
                          selectedFrequency === freq
                            ? 'border-medical-primary bg-medical-primary text-white'
                            : 'border-slate-200 text-slate-600 hover:border-medical-primary'
                        }`}
                      >
                        {freq}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">Notes (optional)</label>
                  <textarea
                    placeholder="e.g., Take with food"
                    value={formData.notes}
                    onChange={e => setFormData({...formData, notes: e.target.value})}
                    rows={2}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary/20 focus:border-medical-primary resize-none text-sm"
                  />
                </div>

                {editingMedicine && (
                  <Button
                    variant="danger"
                    fullWidth
                    size="sm"
                    onClick={() => {
                      deleteMedicine(editingMedicine.id)
                      setShowAddModal(false)
                      setEditingMedicine(null)
                      resetForm()
                    }}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Medicine
                  </Button>
                )}

                <Button 
                  fullWidth 
                  size="lg" 
                  className="mt-2"
                  onClick={editingMedicine ? updateMedicine : addMedicine}
                >
                  {editingMedicine ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 mr-2" />
                      Update Medicine
                    </>
                  ) : (
                    <>
                      <Plus className="w-5 h-5 mr-2" />
                      Add Medicine
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
