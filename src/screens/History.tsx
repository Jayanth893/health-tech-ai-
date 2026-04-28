import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Stethoscope, 
  Pill, 
  Bot, 
  Calendar,
  Clock,
  FileText,
  Download,
  Filter,
  Upload,
  X,
  AlertCircle
} from 'lucide-react'
import Header from '../components/Header'
import Card from '../components/Card'
import Button from '../components/Button'

const tabs = [
  { id: 'symptoms', label: 'Symptoms', icon: Stethoscope },
  { id: 'medicine', label: 'Medicine', icon: Pill },
  { id: 'chat', label: 'AI Chat', icon: Bot },
  { id: 'reports', label: 'Reports', icon: FileText },
]

const symptomHistory = [
  {
    id: 1,
    date: 'Today, 9:30 AM',
    title: 'Headache & Fever',
    status: 'Analyzed',
    aiResult: 'Common Cold (85% match)',
    severity: 'Mild',
    symptoms: ['Headache', 'Fatigue', 'Sore Throat'],
  },
  {
    id: 2,
    date: 'Dec 23, 2:15 PM',
    title: 'Chest Pain & Shortness of Breath',
    status: 'Analyzed',
    aiResult: 'Muscle Strain (60% match)',
    severity: 'Moderate',
    symptoms: ['Chest Pain', 'Difficulty Breathing'],
  },
  {
    id: 3,
    date: 'Dec 20, 10:00 AM',
    title: 'Stomach Pain',
    status: 'Analyzed',
    aiResult: 'Indigestion (75% match)',
    severity: 'Mild',
    symptoms: ['Stomach Pain', 'Bloating'],
  },
]

const medicineHistory = [
  {
    id: 1,
    date: 'Today, 8:00 AM',
    name: 'Vitamin D3',
    dosage: '1000 IU',
    status: 'Taken',
  },
  {
    id: 2,
    date: 'Today, 8:00 AM',
    name: 'Paracetamol',
    dosage: '500mg',
    status: 'Taken',
  },
  {
    id: 3,
    date: 'Yesterday, 8:00 AM',
    name: 'Vitamin D3',
    dosage: '1000 IU',
    status: 'Taken',
  },
  {
    id: 4,
    date: 'Dec 22, 2:00 PM',
    name: 'Omega-3',
    dosage: '1000mg',
    status: 'Missed',
  },
]

const chatHistory = [
  {
    id: 1,
    date: 'Today, 10:30 AM',
    question: 'What are the symptoms of flu?',
    answer: 'Flu symptoms include fever, cough, sore throat, runny nose, body aches...',
  },
  {
    id: 2,
    date: 'Yesterday, 3:45 PM',
    question: 'How much water should I drink daily?',
    answer: 'The recommended daily water intake is about 8 glasses (2 liters) for adults...',
  },
]

const reportHistory = [
  {
    id: 1,
    title: 'Annual Checkup 2024',
    date: 'Jan 15, 2024',
    type: 'Checkup',
    doctor: 'Dr. Smith',
    status: 'Completed'
  },
  {
    id: 2,
    title: 'Blood Test Results',
    date: 'Dec 20, 2023',
    type: 'Lab Report',
    doctor: 'Lab Center',
    status: 'Completed'
  },
  {
    id: 3,
    title: 'X-Ray - Chest',
    date: 'Nov 10, 2023',
    type: 'Imaging',
    doctor: 'Radiology Dept',
    status: 'Completed'
  },
  {
    id: 4,
    title: 'ECG Report',
    date: 'Oct 5, 2023',
    type: 'Cardiology',
    doctor: 'Dr. Johnson',
    status: 'Completed'
  },
]

export default function History() {
  const [activeTab, setActiveTab] = useState<'symptoms' | 'medicine' | 'chat' | 'reports'>('symptoms')
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedFile(file)
    }
  }
  
  const handleUpload = () => {
    if (!uploadedFile) return
    
    setIsUploading(true)
    setUploadProgress(0)
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          setShowUploadModal(false)
          setUploadedFile(null)
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <Header title="Health History" showNotification />

      <div className="px-4 py-4 space-y-4">
        {/* Tabs */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-lg transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-medical-primary shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-4 gap-3">
          <Card className="text-center p-3">
            <p className="text-2xl font-bold text-medical-primary">12</p>
            <p className="text-xs text-slate-500">Symptom Checks</p>
          </Card>
          <Card className="text-center p-3">
            <p className="text-2xl font-bold text-medical-secondary">48</p>
            <p className="text-xs text-slate-500">Medicines Taken</p>
          </Card>
          <Card className="text-center p-3">
            <p className="text-2xl font-bold text-blue-500">24</p>
            <p className="text-xs text-slate-500">AI Consultations</p>
          </Card>
          <Card className="text-center p-3">
            <p className="text-2xl font-bold text-purple-500">8</p>
            <p className="text-xs text-slate-500">Reports</p>
          </Card>
        </div>

        {/* Filter */}
        <div className="flex items-center justify-between">
          <p className="font-semibold text-slate-800">
            {activeTab === 'symptoms' && 'Symptom Check History'}
            {activeTab === 'medicine' && 'Medicine History'}
            {activeTab === 'chat' && 'AI Chat History'}
            {activeTab === 'reports' && 'Report Uploads History'}
          </p>
          <button className="flex items-center gap-1 text-sm text-medical-primary">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>

        {/* Symptom History */}
        {activeTab === 'symptoms' && (
          <div className="space-y-3">
            {symptomHistory.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-medical-blue-100 text-medical-primary rounded-xl flex items-center justify-center">
                        <Stethoscope className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800">{item.title}</h4>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.date}
                        </p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.severity === 'Mild' ? 'bg-medical-green-100 text-medical-green-700' :
                      item.severity === 'Moderate' ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {item.severity}
                    </span>
                  </div>
                  
                  <div className="bg-slate-50 rounded-xl p-3 mb-3">
                    <p className="text-xs text-slate-500 mb-1">AI Analysis Result</p>
                    <p className="text-sm font-medium text-slate-800">{item.aiResult}</p>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {item.symptoms.map(symptom => (
                      <span key={symptom} className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs">
                        {symptom}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-400">Status: {item.status}</span>
                    <button className="flex items-center gap-1 text-sm text-medical-primary">
                      <FileText className="w-4 h-4" />
                      View Report
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Medicine History */}
        {activeTab === 'medicine' && (
          <div className="space-y-3">
            {medicineHistory.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      item.status === 'Taken' ? 'bg-medical-green-100 text-medical-secondary' : 'bg-red-100 text-red-500'
                    }`}>
                      <Pill className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800">{item.name}</h4>
                      <p className="text-xs text-slate-500">{item.dosage}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {item.date}
                    </p>
                    <span className={`text-xs font-medium ${
                      item.status === 'Taken' ? 'text-medical-green-700' : 'text-red-600'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Chat History */}
        {activeTab === 'chat' && (
          <div className="space-y-3">
            {chatHistory.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-medical-blue-100 text-medical-primary rounded-xl flex items-center justify-center">
                      <Bot className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {item.date}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-800">Q: {item.question}</p>
                    <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-xl">
                      A: {item.answer}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Report History */}
        {activeTab === 'reports' && (
          <div className="space-y-3">
            {reportHistory.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800">{item.title}</h4>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.date}
                        </p>
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      {item.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4">
                      <span className="text-slate-600">Type: {item.type}</span>
                      <span className="text-slate-600">Doctor: {item.doctor}</span>
                    </div>
                    <button className="flex items-center gap-1 text-medical-primary hover:text-medical-primary/80">
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Export Button */}
        <button className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-300 rounded-xl text-slate-500 hover:border-medical-primary hover:text-medical-primary transition-colors">
          <Download className="w-5 h-5" />
          Export Health Report
        </button>

        {/* Upload Report Button */}
        <Button 
          variant="outline" 
          fullWidth
          onClick={() => setShowUploadModal(true)}
        >
          <Upload className="w-4 h-4 mr-2" />
          Upload New Report
        </Button>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowUploadModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800">Upload Medical Report</h3>
                <button onClick={() => setShowUploadModal(false)}>
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-medical-primary transition-colors">
                  <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                  <p className="text-sm text-slate-600 mb-2">Drag and drop your file here</p>
                  <p className="text-xs text-slate-400 mb-4">or</p>
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="inline-block px-4 py-2 bg-medical-primary text-white rounded-lg text-sm cursor-pointer hover:bg-medical-primary/90"
                  >
                    Browse Files
                  </label>
                </div>
                
                {uploadedFile && (
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                    <FileText className="w-5 h-5 text-medical-primary" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-800">{uploadedFile.name}</p>
                      <p className="text-xs text-slate-500">{(uploadedFile.size / 1024).toFixed(2)} KB</p>
                    </div>
                    <button 
                      onClick={() => setUploadedFile(null)}
                      className="text-slate-400 hover:text-red-500"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
                
                {isUploading && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Uploading...</span>
                      <span className="text-medical-primary font-medium">{uploadProgress}%</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-medical-primary transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}
                
                <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-xl">
                  <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-700">
                    Supported formats: PDF, JPG, PNG. Maximum file size: 10MB.
                  </p>
                </div>
                
                <Button 
                  fullWidth 
                  onClick={handleUpload}
                  disabled={!uploadedFile || isUploading}
                >
                  {isUploading ? 'Uploading...' : 'Upload Report'}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
