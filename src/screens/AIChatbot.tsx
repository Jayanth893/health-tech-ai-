import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Send, 
  Mic, 
  MicOff, 
  Bot, 
  User, 
  Clock,
  Shield,
  Lightbulb,
  X,
  Info
} from 'lucide-react'
import Header from '../components/Header'
import Card from '../components/Card'

const suggestions = [
  'What are common cold symptoms?',
  'How to reduce fever naturally?',
  'Tips for better sleep',
  'Healthy diet recommendations',
  'Exercise for beginners',
  'Stress management tips',
  'Vitamin supplements guide',
  'When to see a doctor',
]

const dailyHealthTips = [
  '💧 Drink at least 8 glasses of water today to stay hydrated.',
  '🚶 Take a 10-minute walk after meals to aid digestion.',
  '😴 Aim for 7-9 hours of sleep tonight for better recovery.',
  '🥗 Add colorful vegetables to your next meal for nutrients.',
  '🧘 Take 5 minutes to practice deep breathing and reduce stress.',
  '📱 Limit screen time 1 hour before bed for better sleep quality.',
  '🍎 Eat a piece of fruit instead of processed snacks today.',
  '💪 Do 10 minutes of stretching to improve flexibility.',
]

interface Message {
  id: string
  type: 'user' | 'ai'
  text: string
  timestamp: Date
  suggestions?: string[]
  category?: 'symptoms' | 'medicine' | 'wellness' | 'nutrition' | 'exercise' | 'mental' | 'general'
}

const initialMessages: Message[] = [
  {
    id: '1',
    type: 'ai',
    text: 'Hello! I\'m your AI Health Assistant. I can help you with health advice, answer your questions, provide wellness tips, and guide you on medicines. What would you like to know today?',
    timestamp: new Date(),
    suggestions: ['Daily health tip', 'Check symptoms', 'Medicine guidance', 'Wellness tips'],
    category: 'general',
  },
]

export default function AIChatbot() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [showDailyTip, setShowDailyTip] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const recognitionRef = useRef<any>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Load messages from localStorage
  useEffect(() => {
    const savedMessages = localStorage.getItem('healthmate_chat_history')
    if (savedMessages) {
      const parsed = JSON.parse(savedMessages)
      parsed.forEach((msg: Message) => msg.timestamp = new Date(msg.timestamp))
      setMessages(parsed)
    }
  }, [])

  // Save messages to localStorage
  useEffect(() => {
    if (messages.length > 1) {
      localStorage.setItem('healthmate_chat_history', JSON.stringify(messages))
    }
  }, [messages])

  // Setup voice recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = 'en-US'

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setInput(transcript)
        setIsListening(false)
      }

      recognitionRef.current.onerror = () => {
        setIsListening(false)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    }
  }, [])

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      text,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    try {
      // Call AI backend API (no authentication required now)
      const token = localStorage.getItem('token')
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      }
      // Add auth header if user is logged in
      if (token) {
        headers['Authorization'] = `Bearer ${token}`
      }

      const response = await fetch('http://localhost:5000/api/ai/chat', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          message: text,
          sessionId: 'current-session',
          category: 'general',
          // Include recent conversation context for better responses
          context: messages.slice(-5).map(m => ({ type: m.type, text: m.text }))
        })
      })

      const data = await response.json()
      
      if (data.success) {
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          text: data.data.response,
          timestamp: new Date(),
          suggestions: getSmartSuggestions(data.data.category),
          category: data.data.category,
        }
        setMessages(prev => [...prev, aiResponse])
      } else {
        throw new Error(data.message || 'Failed to get response')
      }
    } catch (error) {
      console.error('Error getting AI response:', error)
      // Fallback to local response if API fails
      const response = getAIResponse(text, messages)
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        text: response.text,
        timestamp: new Date(),
        suggestions: response.suggestions,
        category: response.category,
      }
      setMessages(prev => [...prev, aiResponse])
    }

    setIsTyping(false)
  }

  // Generate smart suggestions based on context
  const getSmartSuggestions = (category: string): string[] => {
    const suggestions: Record<string, string[]> = {
      symptoms: ['What causes this?', 'Home remedies', 'When to see doctor', 'Prevention tips'],
      medicine: ['Side effects?', 'How to take?', 'Interactions', 'Alternatives'],
      wellness: ['Daily tips', 'Long-term benefits', 'Related topics'],
      nutrition: ['Meal ideas', 'Foods to avoid', 'Portion sizes'],
      exercise: ['Beginner guide', 'Safety tips', 'How often?'],
      mental: ['Coping strategies', 'When to seek help', 'Quick exercises'],
      general: ['Tell me more', 'Related topics', 'Ask another question']
    }
    return suggestions[category] || suggestions.general
  }

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Voice recognition is not supported in your browser')
      return
    }

    if (isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    } else {
      recognitionRef.current.start()
      setIsListening(true)
    }
  }

  const handleDailyTip = () => {
    const tip = dailyHealthTips[Math.floor(Math.random() * dailyHealthTips.length)]
    const tipMessage: Message = {
      id: Date.now().toString(),
      type: 'ai',
      text: `🌟 Today's Health Tip: ${tip}`,
      timestamp: new Date(),
      suggestions: ['Give me another tip', 'How to stay healthy?', 'Wellness routine'],
      category: 'wellness',
    }
    setMessages(prev => [...prev, tipMessage])
    setShowDailyTip(false)
  }

  const getAIResponse = (input: string, conversationHistory?: Message[]): { text: string; suggestions: string[]; category: 'symptoms' | 'medicine' | 'wellness' | 'nutrition' | 'exercise' | 'mental' | 'general' } => {
    const lowerInput = input.toLowerCase()
    
    // Check for follow-up questions based on conversation history
    if (conversationHistory && conversationHistory.length > 0) {
      const lastAI = conversationHistory.filter(m => m.type === 'ai').pop()
      const isFollowUp = lowerInput.includes('more') || lowerInput.includes('tell me') || 
                        lowerInput.includes('what else') || lowerInput.includes('why') ||
                        lowerInput.includes('how') || lowerInput.includes('when') ||
                        input.length < 20 // Short questions are usually follow-ups
      
      if (lastAI && isFollowUp) {
        // Provide contextual follow-up response
        if (lastAI.category === 'symptoms') {
          return {
            text: 'Based on your previous question, here are additional details:\n\n' +
                  'If your symptoms persist beyond a few days, worsen, or you develop new symptoms like fever over 101°F, difficulty breathing, or severe pain, you should seek medical attention promptly.\n\n' +
                  '🏥 Monitoring tips:\n• Keep a symptom diary\n• Note triggers and relief methods\n• Track duration and severity\n• Take photos if there are visible changes',
            suggestions: ['When to see doctor', 'Symptom tracking', 'Home remedies'],
            category: 'symptoms'
          }
        }
        if (lastAI.category === 'medicine') {
          return {
            text: 'Additional medication guidance:\n\n' +
                  '⚠️ Important safety tips:\n• Never exceed recommended dosage\n• Check expiration dates regularly\n• Store in cool, dry place away from children\n• Keep a medication list for doctor visits\n• Watch for side effects and report to doctor\n\n' +
                  '💡 Generic vs Brand: Both contain the same active ingredients and are equally effective.',
            suggestions: ['Side effects', 'Drug interactions', 'Storage tips'],
            category: 'medicine'
          }
        }
      }
    }
    
    // Symptoms
    if (lowerInput.includes('cold') || lowerInput.includes('fever') || lowerInput.includes('flu')) {
      return {
        text: 'Common cold symptoms include runny nose, sore throat, cough, sneezing, and mild fever. Flu symptoms are more severe with high fever, body aches, and fatigue.\n\n📋 Recommendations:\n• Rest and stay hydrated\n• Use over-the-counter pain relievers\n• Gargle with warm salt water\n• Use a humidifier\n\n⚠️ See a doctor if: fever exceeds 103°F (39.4°C), lasts more than 3 days, or you have difficulty breathing.',
        suggestions: ['Home remedies for cold', 'When to see a doctor', 'Flu vs cold'],
        category: 'symptoms'
      }
    }
    
    if (lowerInput.includes('headache') || lowerInput.includes('migraine')) {
      return {
        text: 'Headaches can be caused by stress, dehydration, eye strain, or lack of sleep. Migraines are more severe with throbbing pain and sensitivity to light.\n\n💡 Relief tips:\n• Rest in a quiet, dark room\n• Stay hydrated\n• Apply cold or warm compress\n• Practice relaxation techniques\n\n💊 Consider over-the-counter pain relievers if needed. Seek medical attention if headaches are frequent or severe.',
        suggestions: ['Prevent headaches', 'Migraine triggers', 'Natural remedies'],
        category: 'symptoms'
      }
    }
    
    if (lowerInput.includes('stomach') || lowerInput.includes('nausea') || lowerInput.includes('digestion')) {
      return {
        text: 'Digestive issues can include nausea, bloating, indigestion, or stomach pain. Common causes include food intolerance, stress, or infections.\n\n🍽️ Dietary tips:\n• Eat smaller, frequent meals\n• Avoid trigger foods\n• Stay hydrated\n• Eat slowly and chew thoroughly\n\n🚨 Seek medical help if: severe pain, blood in stool, or symptoms persist beyond 2 days.',
        suggestions: ['Foods for digestion', 'Ginger remedies', 'When to worry'],
        category: 'symptoms'
      }
    }
    
    // Medicine
    if (lowerInput.includes('medicine') || lowerInput.includes('pill') || lowerInput.includes('drug')) {
      return {
        text: 'When taking medicines:\n\n💊 General guidelines:\n• Follow dosage instructions exactly\n• Take with or without food as directed\n• Store at proper temperature\n• Check expiration dates\n• Never share prescription medications\n\n⏰ Set reminders to take medicines on time. Keep a list of all medications you take and share it with your doctor.\n\n⚠️ Always consult your doctor or pharmacist before starting new medications, especially if you have existing conditions or take other drugs.',
        suggestions: ['Side effects to watch', 'Drug interactions', 'Storage tips'],
        category: 'medicine'
      }
    }
    
    if (lowerInput.includes('vitamin') || lowerInput.includes('supplement')) {
      return {
        text: 'Common vitamins and their benefits:\n\n🔸 Vitamin D: Bone health, immune function\n🔸 Vitamin C: Immune support, skin health\n🔸 B-Complex: Energy metabolism, nerve function\n🔸 Omega-3: Heart health, brain function\n🔸 Calcium: Bone strength, muscle function\n\n💡 Tips:\n• Get vitamins from food first\n• Consult a doctor before supplements\n• Some vitamins are fat-soluble (A, D, E, K)\n• Take with food for better absorption',
        suggestions: ['Vitamin D sources', 'Natural supplements', 'Dosage guidelines'],
        category: 'medicine'
      }
    }
    
    // Wellness
    if (lowerInput.includes('sleep') || lowerInput.includes('insomnia')) {
      return {
        text: 'Quality sleep is essential for health. Here\'s how to improve it:\n\n😴 Sleep hygiene tips:\n• Maintain consistent sleep schedule\n• Keep bedroom cool (65-68°F) and dark\n• Avoid screens 1 hour before bed\n• No caffeine after 2 PM\n• Exercise regularly, but not close to bedtime\n• Wind down with relaxation techniques\n\n🎯 Aim for 7-9 hours of sleep per night. If insomnia persists, consider consulting a sleep specialist.',
        suggestions: ['Sleep positions', 'Natural sleep aids', 'Wake up energized'],
        category: 'wellness'
      }
    }
    
    if (lowerInput.includes('stress') || lowerInput.includes('anxiety') || lowerInput.includes('relax')) {
      return {
        text: 'Managing stress is crucial for overall health:\n\n🧘 Stress relief techniques:\n• Deep breathing exercises (4-7-8 technique)\n• Progressive muscle relaxation\n• Mindfulness meditation\n• Regular physical activity\n• Spending time in nature\n• Connecting with loved ones\n\n💡 Quick tip: Take 5 deep breaths, inhaling for 4 counts, holding for 7, and exhaling for 8. This activates your body\'s relaxation response.',
        suggestions: ['Meditation guide', 'Breathing exercises', 'Work-life balance'],
        category: 'mental'
      }
    }
    
    // Nutrition
    if (lowerInput.includes('diet') || lowerInput.includes('food') || lowerInput.includes('eat') || lowerInput.includes('nutrition')) {
      return {
        text: 'A balanced diet includes:\n\n🥗 Key components:\n• Fruits and vegetables (5+ servings daily)\n• Whole grains (brown rice, oats, quinoa)\n• Lean proteins (chicken, fish, legumes)\n• Healthy fats (avocado, nuts, olive oil)\n• Dairy or alternatives\n\n💡 Hydration: Drink 8 glasses of water daily. Limit processed foods, added sugars, and excessive sodium.\n\n🎯 Focus on variety and moderation rather than strict restrictions.',
        suggestions: ['Meal planning', 'Healthy snacks', 'Superfoods'],
        category: 'nutrition'
      }
    }
    
    if (lowerInput.includes('water') || lowerInput.includes('hydrate')) {
      return {
        text: 'Staying hydrated is vital for health:\n\n💧 Benefits of proper hydration:\n• Regulates body temperature\n• Lubricates joints\n• Protects tissues\n• Helps eliminate waste\n• Improves cognitive function\n\n📏 Recommendations:\n• 8 glasses (64 oz) daily minimum\n• More if active or in hot weather\n• Drink water throughout the day\n• Limit caffeine and alcohol\n\n💡 Tip: Keep a water bottle with you and set reminders to drink!',
        suggestions: ['Signs of dehydration', 'Flavoring water', 'Hydration tracking'],
        category: 'nutrition'
      }
    }
    
    // Exercise
    if (lowerInput.includes('exercise') || lowerInput.includes('workout') || lowerInput.includes('fitness')) {
      return {
        text: 'Regular exercise is essential for health:\n\n🏃 Recommended guidelines:\n• 150 minutes moderate activity weekly\n• Or 75 minutes vigorous activity\n• Plus strength training 2x weekly\n\n💡 Types of exercise:\n• Cardio: Walking, running, swimming\n• Strength: Weight training, resistance bands\n• Flexibility: Yoga, stretching\n• Balance: Tai chi, stability exercises\n\n🎯 Start slow and gradually increase. Even 10-minute walks count! Always consult a doctor before starting a new exercise program.',
        suggestions: ['Beginner workout', 'Home exercises', 'Stay motivated'],
        category: 'exercise'
      }
    }
    
    // Daily tip request
    if (lowerInput.includes('tip') || lowerInput.includes('daily') || lowerInput.includes('health tip')) {
      const tip = dailyHealthTips[Math.floor(Math.random() * dailyHealthTips.length)]
      return {
        text: `🌟 ${tip}`,
        suggestions: ['Give me another tip', 'Wellness routine', 'Healthy habits'],
        category: 'wellness'
      }
    }
    
    // When to see doctor
    if (lowerInput.includes('doctor') || lowerInput.includes('medical help') || lowerInput.includes('hospital') || lowerInput.includes('emergency')) {
      return {
        text: '⚠️ When to seek medical attention:\n\n🚨 Emergency: Call emergency services for:\n• Chest pain or pressure\n• Difficulty breathing\n• Severe bleeding\n• Sudden severe headache\n• Loss of consciousness\n\n🏥 See a doctor if:\n• Symptoms persist beyond expected duration\n• Condition worsens despite home care\n• You have high fever (103°F+)\n• Experiencing unusual symptoms\n• Concerned about your health\n\n💡 When in doubt, it\'s always better to consult a healthcare professional.',
        suggestions: ['Find a doctor', 'Emergency numbers', 'Telehealth options'],
        category: 'general'
      }
    }

    // Diabetes
    if (lowerInput.includes('diabetes') || lowerInput.includes('blood sugar') || lowerInput.includes('glucose') || lowerInput.includes('insulin')) {
      return {
        text: 'Diabetes management:\n\n📊 Blood sugar targets:\n• Fasting: 80-130 mg/dL\n• After meals: <180 mg/dL\n• A1C: <7%\n\n🍽️ Nutrition:\n• Count carbohydrates\n• Choose low glycemic foods\n• Eat consistent meal times\n• Limit sugary drinks\n• Increase fiber\n\n🏃 Exercise:\n• 150 min/week moderate activity\n• Check glucose before/after\n• Carry fast-acting carbs\n\n⚠️ Watch for: Excessive thirst, frequent urination, fatigue, blurred vision.\n\n🩺 Regular checkups: A1C every 3-6 months, annual eye exams, foot care.',
        suggestions: ['Diabetes diet', 'Blood sugar monitoring', 'Complications prevention'],
        category: 'general'
      }
    }

    // Blood Pressure
    if (lowerInput.includes('blood pressure') || lowerInput.includes('hypertension') || lowerInput.includes('high bp')) {
      return {
        text: 'Blood pressure management:\n\n📊 Categories:\n• Normal: <120/80\n• Elevated: 120-129/<80\n• Stage 1: 130-139/80-89\n• Stage 2: 140+/90+\n\n🥗 DASH Diet (proven to lower BP):\n• Fruits, vegetables, whole grains\n• Low-fat dairy\n• Lean proteins\n• Limit sodium (<1,500-2,300mg)\n\n🏃 Lifestyle:\n• Regular exercise (150 min/week)\n• Maintain healthy weight\n• Limit alcohol\n• Don\'t smoke\n• Manage stress\n\n💊 Medications: Diuretics, ACE inhibitors, ARBs, calcium channel blockers.\n\n⚠️ Emergency: >180/120 with symptoms = Call 911',
        suggestions: ['DASH diet', 'Home BP monitoring', 'Natural remedies'],
        category: 'general'
      }
    }

    // Heart Health
    if (lowerInput.includes('heart') || lowerInput.includes('cholesterol') || lowerInput.includes('cardiovascular') || lowerInput.includes('chest pain')) {
      return {
        text: 'Heart health basics:\n\n📊 Know your numbers:\n• Blood pressure: <120/80\n• Total cholesterol: <200\n• LDL (bad): <100\n• HDL (good): >60\n• Triglycerides: <150\n\n🥗 Heart-healthy diet (Mediterranean):\n• Vegetables, fruits, whole grains\n• Fatty fish 2x/week\n• Nuts, olive oil\n• Limit red meat, processed foods\n\n🏃 Exercise: 150 min/week moderate activity\n\n🚫 Don\'t smoke - greatest single risk factor\n\n🚨 Heart attack signs: Chest pressure, shortness of breath, cold sweat, nausea. Call 911!',
        suggestions: ['Lower cholesterol', 'Heart-healthy recipes', 'Stroke prevention'],
        category: 'general'
      }
    }

    // Allergies
    if (lowerInput.includes('allergy') || lowerInput.includes('allergies') || lowerInput.includes('allergic') || lowerInput.includes('sneezing') || lowerInput.includes('itchy eyes')) {
      return {
        text: 'Managing allergies:\n\n🤧 Common triggers:\n• Pollen (trees, grass, weeds)\n• Dust mites\n• Pet dander\n• Mold\n\n💊 Treatments:\n• Antihistamines: Cetirizine (Zyrtec), Loratadine (Claritin), Fexofenadine (Allegra)\n• Nasal steroids: Fluticasone (Flonase)\n• Eye drops: Ketotifen (Zaditor)\n• Decongestants: Short-term use only\n\n🌿 Prevention:\n• Check pollen counts\n• Keep windows closed\n• HEPA air purifier\n• Shower before bed\n• Wash bedding weekly\n\n🚨 Anaphylaxis (severe): Difficulty breathing, throat swelling. Use EpiPen, call 911!',
        suggestions: ['Seasonal allergies', 'Food allergies', 'Allergy shots'],
        category: 'general'
      }
    }

    // Pain relievers specific
    if (lowerInput.includes('acetaminophen') || lowerInput.includes('tylenol') || lowerInput.includes('paracetamol') || lowerInput.includes('ibuprofen') || lowerInput.includes('advil') || lowerInput.includes('motrin') || lowerInput.includes('naproxen') || lowerInput.includes('aleve') || lowerInput.includes('aspirin')) {
      return {
        text: 'Pain reliever guide:\n\n1️⃣ Acetaminophen (Tylenol)\n✅ Fever, mild pain, headaches\n⚠️ Max 3,000mg/day\n❌ Liver risk - avoid alcohol\n\n2️⃣ Ibuprofen (Advil, Motrin)\n✅ Inflammation, cramps, fever\n⚠️ Take with food\n❌ Avoid with ulcers, kidney disease\n\n3️⃣ Naproxen (Aleve)\n✅ Longer-lasting (12 hours)\n⚠️ Take with food\n\n4️⃣ Aspirin\n✅ Pain, heart protection\n⚠️ Blood thinning\n❌ Never for children/teens\n\n🎯 Choose:\n• Headache/fever: Acetaminophen\n• Inflammation: Ibuprofen/Naproxen\n• Stomach sensitive: Acetaminophen\n\n⚠️ Never combine multiple NSAIDs',
        suggestions: ['Pain management', 'Side effects', 'Safe dosing'],
        category: 'medicine'
      }
    }

    // Vitamins specific
    if (lowerInput.includes('vitamin d') || lowerInput.includes('vitamin c') || lowerInput.includes('b12') || lowerInput.includes('iron') || lowerInput.includes('calcium') || lowerInput.includes('magnesium') || lowerInput.includes('zinc') || lowerInput.includes('omega') || lowerInput.includes('fish oil')) {
      return {
        text: 'Vitamins & Supplements:\n\n🔸 Vitamin D (600-800 IU)\n• Bone health, immune function\n• Many people deficient\n• Sources: Sunlight, fatty fish, fortified foods\n\n🔸 Vitamin C (75-90mg)\n• Immune support, skin health\n• Sources: Citrus, berries, peppers\n\n🔸 B12\n• Energy, nerve function\n• Important for vegetarians/vegans\n• Sources: Meat, eggs, fortified foods\n\n🔸 Iron\n• Oxygen transport\n• Deficiency common in women\n• Take with vitamin C\n\n🔸 Calcium (1,000-1,200mg)\n• Bone health\n• Take with Vitamin D\n\n💡 Food first, supplements second. Check interactions with medications.',
        suggestions: ['Vitamin testing', 'Food sources', 'Interactions'],
        category: 'medicine'
      }
    }

    // Pregnancy
    if (lowerInput.includes('pregnant') || lowerInput.includes('pregnancy') || lowerInput.includes('prenatal') || lowerInput.includes('expecting')) {
      return {
        text: 'Pregnancy health:\n\n💊 Prenatal vitamins:\n• Folic acid: 400-800 mcg (prevents birth defects)\n• Iron: 27 mg\n• Calcium: 1,000 mg\n• Vitamin D: 600 IU\n• DHA (omega-3)\n\n🍽️ Nutrition:\n• Extra 340-450 calories/day\n• Protein: 71g/day\n• Avoid: Alcohol, smoking, high-mercury fish, unpasteurized dairy\n• Limit caffeine to 200mg/day\n\n🏃 Exercise: 150 min/week moderate activity generally safe\n\n⚠️ Warning signs - call doctor:\n• Vaginal bleeding\n• Severe abdominal pain\n• Severe headache or vision changes\n• Fluid leaking\n• Decreased fetal movement\n• Regular contractions before 37 weeks',
        suggestions: ['Prenatal care', 'Morning sickness', 'Labor signs'],
        category: 'general'
      }
    }

    // COVID-19
    if (lowerInput.includes('covid') || lowerInput.includes('coronavirus')) {
      return {
        text: 'COVID-19 information:\n\n🤧 Common symptoms:\n• Fever or chills\n• Cough\n• Shortness of breath\n• Fatigue\n• Body aches\n• Loss of taste/smell\n• Sore throat\n\n🩺 Testing:\n• PCR tests (most accurate)\n• Rapid antigen tests\n• At-home test kits\n\n🏠 Treatment (mild):\n• Rest and hydration\n• Fever reducers\n• Monitor oxygen levels\n• Isolate to prevent spread\n\n🚨 Emergency warning signs:\n• Trouble breathing\n• Persistent chest pain\n• Confusion\n• Bluish lips/face\n\n💉 Stay up to date with vaccines and boosters.\n\n�️ Prevention: Vaccines, masks in high-risk areas, hand washing.',
        suggestions: ['Long COVID', 'Vaccine info', 'Isolation guidelines'],
        category: 'general'
      }
    }

    // First Aid
    if (lowerInput.includes('first aid') || lowerInput.includes('burn') || lowerInput.includes('cut') || lowerInput.includes('bleeding') || lowerInput.includes('choking') || lowerInput.includes('cpr')) {
      return {
        text: 'Basic first aid:\n\n🔥 Burns:\n• Cool water 10-15 min\n• Don\'t pop blisters\n• Loose bandage\n• Call 911 for large/deep burns\n\n🩸 Cuts/Bleeding:\n• Apply direct pressure\n• Clean with soap and water\n• Antibiotic ointment + bandage\n• Call 911 if severe bleeding\n\n😮 Choking (Heimlich):\n• Stand behind person\n• Fist just above navel\n• Quick upward thrusts\n• Call 911 if unconscious\n\n❤️ CPR:\n• Call 911 first\n• Push hard and fast in center of chest\n• 100-120 beats/min\n• Continue until help arrives\n\n⚡ AED: Turn on, follow voice prompts\n\n📝 Good Samaritan laws protect helpers.',
        suggestions: ['CPR training', 'First aid kit', 'When to call 911'],
        category: 'general'
      }
    }

    // Mental health - Depression
    if (lowerInput.includes('depression') || lowerInput.includes('depressed') || lowerInput.includes('feeling sad') || lowerInput.includes('hopeless')) {
      return {
        text: 'Understanding depression:\n\n📊 Symptoms (5+ for 2 weeks):\n• Depressed mood most of the day\n• Loss of interest in activities\n• Sleep changes (too much/too little)\n• Fatigue or low energy\n• Difficulty concentrating\n• Feelings of worthlessness\n• Thoughts of death or suicide\n\n🩺 Treatment options:\n1️⃣ Psychotherapy (CBT, IPT)\n2️⃣ Antidepressants (SSRIs, SNRIs)\n3️⃣ Lifestyle: Exercise, sleep hygiene, social connection\n4️⃣ Brain stimulation (for resistant cases)\n\n💚 Helpful strategies:\n• Regular exercise (especially aerobic)\n• Maintain routine\n• Stay connected with loved ones\n• Practice self-compassion\n• Limit alcohol\n\n🆘 If having thoughts of suicide: Call 988 (Suicide & Crisis Lifeline) or 911. You are not alone.',
        suggestions: ['Finding a therapist', 'Antidepressants', 'Self-care strategies'],
        category: 'mental'
      }
    }

    // Mental health - Anxiety specific
    if (lowerInput.includes('anxiety') || lowerInput.includes('panic attack') || lowerInput.includes('worried') || lowerInput.includes('nervous')) {
      return {
        text: 'Managing anxiety:\n\n🫁 Breathing techniques:\n• 4-7-8 breathing: Inhale 4, hold 7, exhale 8\n• Box breathing: 4 counts each (inhale, hold, exhale, hold)\n• Belly breathing: Hand on stomach should rise\n\n🧘 Grounding (5-4-3-2-1):\n• 5 things you see\n• 4 things you can touch\n• 3 things you hear\n• 2 things you smell\n• 1 thing you taste\n\n🧠 Cognitive strategies:\n• Challenge negative thoughts\n• Ask: Is this fact or feeling?\n• Practice mindfulness\n• Progressive muscle relaxation\n\n⚡ During panic attack:\n• Remind yourself it will pass\n• Focus on breathing\n• Use grounding techniques\n• Call someone supportive\n\n💊 Treatment: Therapy (CBT), medications (SSRIs, benzodiazepines short-term)\n\n🆘 If overwhelming: Talk to a mental health professional.',
        suggestions: ['CBT techniques', 'Anxiety medications', 'Mindfulness apps'],
        category: 'mental'
      }
    }

    // Sleep
    if (lowerInput.includes('sleep') || lowerInput.includes('insomnia') || lowerInput.includes('can\'t sleep') || lowerInput.includes('tired')) {
      return {
        text: `Improving sleep:\n\n🌙 Sleep hygiene:\n• Consistent schedule (same time daily)\n• Bedroom: Cool (65-68°F), dark, quiet\n• No screens 1 hour before bed\n• No caffeine after 2 PM\n• Regular exercise (not right before bed)\n\n🧘 Relaxation:\n• Deep breathing (4-7-8 method)\n• Progressive muscle relaxation\n• Meditation or mindfulness\n• Warm bath 1-2 hours before bed\n• Reading physical books\n\n💊 Sleep aids:\n• Melatonin: 0.5-5mg, 30-60 min before bed\n• Diphenhydramine (Benadryl): Short term only\n• CBT-I: Most effective long-term treatment\n\n⏰ Adults need 7-9 hours\n\n⚠️ See specialist if: Insomnia >3 months, loud snoring with pauses, restless legs, daytime sleepiness.`,
        suggestions: ['Sleep aids', 'CBT-I', 'Sleep apnea signs'],
        category: 'wellness'
      }
    }

    // Weight loss
    if (lowerInput.includes('lose weight') || lowerInput.includes('weight loss') || lowerInput.includes('dieting') || lowerInput.includes('burn fat')) {
      return {
        text: 'Healthy weight management:\n\n🔥 Fundamentals:\n• Safe rate: 1-2 lbs/week\n• 500-1000 calorie daily deficit\n• 1 pound = 3,500 calories\n\n🍽️ Nutrition:\n• Eat protein at every meal (preserves muscle)\n• Half plate vegetables\n• Choose whole grains\n• Limit liquid calories\n• Practice portion control\n• Eat mindfully (slow down)\n\n🏃 Exercise:\n• Cardio burns calories\n• Strength training builds muscle (burns more at rest)\n• Aim for 300 min/week for weight loss\n\n🧠 Behavioral:\n• Food journaling\n• Identify triggers\n• Plan for challenges\n• Get adequate sleep\n• Set realistic goals\n\n⚠️ Avoid crash diets (<1,200 calories). Focus on sustainable lifestyle changes.',
        suggestions: ['Meal planning', 'Exercise plans', 'Portion control'],
        category: 'nutrition'
      }
    }

    // Default response
    return {
      text: 'That\'s a great health question! I can help with information about:\n\n🏥 Symptoms & Conditions\n• Cold, flu, COVID-19, fever\n• Headaches, stomach issues\n• Allergies, diabetes, blood pressure\n\n💊 Medicines & Treatments\n• Pain relievers, vitamins\n• Safe medication use\n\n🥗 Nutrition & Diet\n• Healthy eating, weight management\n• Hydration, meal planning\n\n🏃 Exercise & Fitness\n• Workout recommendations\n• Beginner plans, exercise safety\n\n🧠 Mental Health\n• Stress, anxiety, depression\n• Sleep improvement\n\n❤️ General Health\n• Heart health, bone health\n• First aid, when to see doctor\n\n⚠️ Remember: I provide general information. For specific medical advice, please consult a healthcare professional.',
      suggestions: ['Daily health tip', 'Check symptoms', 'Wellness advice', 'Medicine info'],
      category: 'general'
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header title="AI Health Assistant" showNotification />

      {/* AI Info Card */}
      <div className="px-4 pt-2">
        <Card className="bg-gradient-to-r from-medical-blue-50 to-medical-green-50 border border-medical-primary/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-medical-primary rounded-xl flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-slate-800">HealthMate AI</h3>
                <span className="px-2 py-0.5 bg-medical-green-100 text-medical-green-700 text-xs rounded-full font-medium">
                  Online
                </span>
              </div>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <Shield className="w-3 h-3" />
                Your conversations are private & secure
              </p>
            </div>
            <button 
              onClick={() => setMessages(initialMessages)}
              className="text-xs text-slate-400 hover:text-slate-600"
              title="Clear chat"
            >
              Clear
            </button>
          </div>
        </Card>
      </div>

      {/* Daily Health Tip Banner */}
      <AnimatePresence>
        {showDailyTip && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="px-4 pt-2"
          >
            <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-amber-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-amber-800">Daily Health Tip</p>
                  <p className="text-xs text-amber-700">Get a personalized health tip for today!</p>
                </div>
                <button 
                  onClick={handleDailyTip}
                  className="px-3 py-1.5 bg-amber-500 text-white rounded-lg text-xs font-medium hover:bg-amber-600 transition-colors"
                >
                  Show Tip
                </button>
                <button 
                  onClick={() => setShowDailyTip(false)}
                  className="text-amber-600 hover:text-amber-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((message, index) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(index * 0.05, 0.3) }}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex gap-3 max-w-[85%] ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.type === 'user' 
                  ? 'bg-medical-primary text-white' 
                  : 'bg-medical-blue-100 text-medical-primary'
              }`}>
                {message.type === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div>
                <div className={`rounded-2xl px-4 py-3 ${
                  message.type === 'user'
                    ? 'bg-medical-primary text-white'
                    : 'bg-white border border-slate-200 text-slate-700'
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-line">{message.text}</p>
                </div>
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
                
                {/* Category Badge for AI messages */}
                {message.category && message.type === 'ai' && (
                  <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${
                    message.category === 'symptoms' ? 'bg-red-100 text-red-700' :
                    message.category === 'medicine' ? 'bg-purple-100 text-purple-700' :
                    message.category === 'wellness' ? 'bg-green-100 text-green-700' :
                    message.category === 'nutrition' ? 'bg-orange-100 text-orange-700' :
                    message.category === 'exercise' ? 'bg-blue-100 text-blue-700' :
                    message.category === 'mental' ? 'bg-pink-100 text-pink-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {message.category.charAt(0).toUpperCase() + message.category.slice(1)}
                  </span>
                )}
                
                {/* Suggestion Chips */}
                {message.suggestions && message.type === 'ai' && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {message.suggestions.map((suggestion, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(suggestion)}
                        className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs text-slate-600 hover:border-medical-primary hover:text-medical-primary transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {/* Typing Indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex gap-3"
            >
              <div className="w-8 h-8 bg-medical-blue-100 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-medical-primary" />
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 bg-slate-300 rounded-full"
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Suggestions */}
      <div className="px-4 py-2 border-t border-slate-100">
        <p className="text-xs text-slate-400 mb-2 flex items-center gap-1">
          <Lightbulb className="w-3 h-3" />
          Quick suggestions
        </p>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSend(suggestion)}
              className="flex-shrink-0 px-4 py-2 bg-white border border-slate-200 rounded-full text-sm text-slate-600 hover:border-medical-primary hover:text-medical-primary transition-colors whitespace-nowrap"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="px-4 py-4 border-t border-slate-200 bg-white safe-area-bottom">
        {/* Medical Disclaimer */}
        <div className="flex items-start gap-2 mb-3 px-2">
          <Info className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-slate-500">
            This AI provides general health information only. Always consult a healthcare professional for medical advice.
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={handleVoiceInput}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              isListening 
                ? 'bg-red-500 text-white animate-pulse' 
                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
            title={isListening ? 'Stop recording' : 'Voice input'}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>
          <div className="flex-1 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isListening ? 'Listening...' : 'Ask about your health...'}
              disabled={isListening}
              className={`w-full rounded-full px-4 py-3 pr-12 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-medical-primary/20 ${
                isListening ? 'bg-red-50 border-2 border-red-300' : 'bg-slate-100'
              }`}
            />
            {input && !isListening && (
              <button
                onClick={() => handleSend()}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-medical-primary rounded-full flex items-center justify-center text-white hover:bg-medical-primary/90 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
