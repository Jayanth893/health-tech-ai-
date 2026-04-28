class AIResponseService {
  // Health knowledge base for symptom analysis
  symptomKnowledgeBase = {
    headache: {
      possibleConditions: [
        { name: 'Tension Headache', confidence: 0.85, severity: 'mild' },
        { name: 'Migraine', confidence: 0.70, severity: 'moderate' },
        { name: 'Dehydration', confidence: 0.60, severity: 'mild' }
      ],
      recommendations: ['Rest in a quiet, dark room', 'Stay hydrated', 'Apply cold or warm compress'],
      precautions: ['Seek medical attention if severe or persistent', 'Watch for vision changes']
    },
    fever: {
      possibleConditions: [
        { name: 'Viral Infection', confidence: 0.80, severity: 'moderate' },
        { name: 'Bacterial Infection', confidence: 0.65, severity: 'moderate' },
        { name: 'Flu', confidence: 0.75, severity: 'moderate' }
      ],
      recommendations: ['Rest and stay hydrated', 'Take fever-reducing medication', 'Monitor temperature'],
      precautions: ['Seek immediate care if fever exceeds 103°F', 'Watch for difficulty breathing']
    },
    cough: {
      possibleConditions: [
        { name: 'Common Cold', confidence: 0.75, severity: 'mild' },
        { name: 'Bronchitis', confidence: 0.60, severity: 'moderate' },
        { name: 'Allergies', confidence: 0.55, severity: 'mild' }
      ],
      recommendations: ['Stay hydrated', 'Use honey for throat relief', 'Use a humidifier'],
      precautions: ['Seek care if cough lasts more than 2 weeks', 'Watch for blood in cough']
    },
    'dry cough': {
      possibleConditions: [
        { name: 'Viral Infection', confidence: 0.70, severity: 'mild' },
        { name: 'Allergies', confidence: 0.65, severity: 'mild' },
        { name: 'Post-Nasal Drip', confidence: 0.60, severity: 'mild' }
      ],
      recommendations: ['Stay hydrated', 'Use throat lozenges', 'Avoid irritants'],
      precautions: ['Seek care if persists more than 3 weeks', 'Watch for worsening at night']
    },
    'wet cough': {
      possibleConditions: [
        { name: 'Bronchitis', confidence: 0.70, severity: 'moderate' },
        { name: 'Pneumonia', confidence: 0.60, severity: 'high' },
        { name: 'Common Cold', confidence: 0.65, severity: 'mild' }
      ],
      recommendations: ['Stay hydrated', 'Use expectorant if needed', 'Rest'],
      precautions: ['Seek care if producing colored mucus', 'Watch for fever']
    },
    chestpain: {
      possibleConditions: [
        { name: 'Heart Attack', confidence: 0.70, severity: 'emergency' },
        { name: 'Angina', confidence: 0.60, severity: 'high' },
        { name: 'Heartburn', confidence: 0.50, severity: 'mild' }
      ],
      recommendations: ['Call emergency services immediately', 'Sit down and rest', 'Chew aspirin if not allergic'],
      precautions: ['This is a medical emergency - do not delay', 'Do not drive yourself to hospital']
    },
    'chest pain': {
      possibleConditions: [
        { name: 'Heart Attack', confidence: 0.70, severity: 'emergency' },
        { name: 'Angina', confidence: 0.60, severity: 'high' },
        { name: 'Heartburn', confidence: 0.50, severity: 'mild' }
      ],
      recommendations: ['Call emergency services immediately', 'Sit down and rest', 'Chew aspirin if not allergic'],
      precautions: ['This is a medical emergency - do not delay', 'Do not drive yourself to hospital']
    },
    'chest tightness': {
      possibleConditions: [
        { name: 'Asthma', confidence: 0.70, severity: 'moderate' },
        { name: 'Anxiety Attack', confidence: 0.60, severity: 'moderate' },
        { name: 'Heart Problem', confidence: 0.50, severity: 'high' }
      ],
      recommendations: ['Sit upright', 'Practice deep breathing', 'Use inhaler if prescribed'],
      precautions: ['Seek care if tightness persists', 'Call emergency if with chest pain']
    },
    'shortness of breath': {
      possibleConditions: [
        { name: 'Asthma Attack', confidence: 0.75, severity: 'high' },
        { name: 'Pneumonia', confidence: 0.60, severity: 'high' },
        { name: 'Anxiety Attack', confidence: 0.50, severity: 'moderate' }
      ],
      recommendations: ['Call emergency services if severe', 'Use inhaler if prescribed', 'Stay calm and sit upright'],
      precautions: ['Seek immediate care if lips turn blue', 'Do not ignore breathing difficulties']
    },
    'difficulty breathing': {
      possibleConditions: [
        { name: 'Asthma Attack', confidence: 0.75, severity: 'high' },
        { name: 'Pneumonia', confidence: 0.60, severity: 'high' },
        { name: 'Anxiety Attack', confidence: 0.50, severity: 'moderate' }
      ],
      recommendations: ['Call emergency services if severe', 'Use inhaler if prescribed', 'Stay calm and sit upright'],
      precautions: ['Seek immediate care if lips turn blue', 'Do not ignore breathing difficulties']
    },
    wheezing: {
      possibleConditions: [
        { name: 'Asthma', confidence: 0.80, severity: 'moderate' },
        { name: 'Allergic Reaction', confidence: 0.60, severity: 'moderate' },
        { name: 'Bronchitis', confidence: 0.55, severity: 'moderate' }
      ],
      recommendations: ['Use inhaler if prescribed', 'Avoid triggers', 'Sit upright'],
      precautions: ['Seek emergency care if severe', 'Watch for bluish lips']
    },
    fatigue: {
      possibleConditions: [
        { name: 'Anemia', confidence: 0.60, severity: 'moderate' },
        { name: 'Hypothyroidism', confidence: 0.55, severity: 'moderate' },
        { name: 'Sleep Deprivation', confidence: 0.70, severity: 'mild' }
      ],
      recommendations: ['Get adequate sleep', 'Eat iron-rich foods', 'Exercise moderately'],
      precautions: ['Seek care if persistent for weeks', 'Check for other symptoms']
    },
    weakness: {
      possibleConditions: [
        { name: 'Dehydration', confidence: 0.65, severity: 'mild' },
        { name: 'Electrolyte Imbalance', confidence: 0.60, severity: 'moderate' },
        { name: 'Viral Infection', confidence: 0.55, severity: 'mild' }
      ],
      recommendations: ['Stay hydrated', 'Rest', 'Eat balanced meals'],
      precautions: ['Seek care if weakness is sudden or severe', 'Watch for muscle pain']
    },
    nausea: {
      possibleConditions: [
        { name: 'Food Poisoning', confidence: 0.70, severity: 'moderate' },
        { name: 'Gastroenteritis', confidence: 0.65, severity: 'moderate' },
        { name: 'Motion Sickness', confidence: 0.50, severity: 'mild' }
      ],
      recommendations: ['Sip clear fluids', 'Eat bland foods', 'Rest'],
      precautions: ['Seek care if vomiting persists', 'Watch for dehydration signs']
    },
    vomiting: {
      possibleConditions: [
        { name: 'Food Poisoning', confidence: 0.75, severity: 'moderate' },
        { name: 'Gastroenteritis', confidence: 0.70, severity: 'moderate' },
        { name: 'Viral Infection', confidence: 0.60, severity: 'mild' }
      ],
      recommendations: ['Sip small amounts of water', 'Rest', 'Avoid solid foods temporarily'],
      precautions: ['Seek care if blood in vomit', 'Watch for severe dehydration']
    },
    diarrhea: {
      possibleConditions: [
        { name: 'Food Poisoning', confidence: 0.75, severity: 'moderate' },
        { name: 'Gastroenteritis', confidence: 0.70, severity: 'moderate' },
        { name: 'IBS', confidence: 0.50, severity: 'mild' }
      ],
      recommendations: ['Stay hydrated', 'Eat BRAT diet', 'Avoid dairy and fatty foods'],
      precautions: ['Seek care if blood in stool', 'Watch for dehydration']
    },
    constipation: {
      possibleConditions: [
        { name: 'Dietary Issues', confidence: 0.70, severity: 'mild' },
        { name: 'Dehydration', confidence: 0.60, severity: 'mild' },
        { name: 'Medication Side Effect', confidence: 0.55, severity: 'mild' }
      ],
      recommendations: ['Increase fiber intake', 'Drink more water', 'Exercise regularly'],
      precautions: ['Seek care if severe pain', 'Watch for blood in stool']
    },
    'stomach pain': {
      possibleConditions: [
        { name: 'Indigestion', confidence: 0.70, severity: 'mild' },
        { name: 'Gastritis', confidence: 0.60, severity: 'moderate' },
        { name: 'Appendicitis', confidence: 0.40, severity: 'emergency' }
      ],
      recommendations: ['Avoid spicy foods', 'Eat smaller meals', 'Rest'],
      precautions: ['Seek immediate care if severe', 'Watch for fever or vomiting']
    },
    'abdominal cramping': {
      possibleConditions: [
        { name: 'Gas', confidence: 0.70, severity: 'mild' },
        { name: 'IBS', confidence: 0.60, severity: 'moderate' },
        { name: 'Menstrual Cramps', confidence: 0.65, severity: 'mild' }
      ],
      recommendations: ['Apply heat', 'Drink warm fluids', 'Rest'],
      precautions: ['Seek care if severe or persistent', 'Watch for fever']
    },
    bloating: {
      possibleConditions: [
        { name: 'Gas', confidence: 0.75, severity: 'mild' },
        { name: 'IBS', confidence: 0.60, severity: 'moderate' },
        { name: 'Food Intolerance', confidence: 0.65, severity: 'mild' }
      ],
      recommendations: ['Avoid carbonated drinks', 'Eat slowly', 'Try peppermint tea'],
      precautions: ['Seek care if with severe pain', 'Watch for weight loss']
    },
    heartburn: {
      possibleConditions: [
        { name: 'Acid Reflux', confidence: 0.80, severity: 'mild' },
        { name: 'GERD', confidence: 0.70, severity: 'moderate' },
        { name: 'Hiatal Hernia', confidence: 0.40, severity: 'moderate' }
      ],
      recommendations: ['Avoid trigger foods', 'Eat smaller meals', 'Don\'t lie down after eating'],
      precautions: ['Seek care if frequent', 'Watch for difficulty swallowing']
    },
    'acid reflux': {
      possibleConditions: [
        { name: 'GERD', confidence: 0.75, severity: 'moderate' },
        { name: 'Hiatal Hernia', confidence: 0.50, severity: 'moderate' },
        { name: 'Dietary Trigger', confidence: 0.70, severity: 'mild' }
      ],
      recommendations: ['Elevate head while sleeping', 'Avoid late meals', 'Reduce caffeine'],
      precautions: ['Seek care if persistent', 'Watch for chest pain']
    },
    indigestion: {
      possibleConditions: [
        { name: 'Overeating', confidence: 0.70, severity: 'mild' },
        { name: 'Gastritis', confidence: 0.60, severity: 'moderate' },
        { name: 'Peptic Ulcer', confidence: 0.45, severity: 'moderate' }
      ],
      recommendations: ['Eat smaller portions', 'Avoid fatty foods', 'Try antacids'],
      precautions: ['Seek care if persistent', 'Watch for black stools']
    },
    'back pain': {
      possibleConditions: [
        { name: 'Muscle Strain', confidence: 0.75, severity: 'mild' },
        { name: 'Herniated Disc', confidence: 0.50, severity: 'moderate' },
        { name: 'Poor Posture', confidence: 0.70, severity: 'mild' }
      ],
      recommendations: ['Apply heat or ice', 'Rest', 'Gentle stretching'],
      precautions: ['Seek care if numbness in legs', 'Watch for loss of bladder control']
    },
    'neck pain': {
      possibleConditions: [
        { name: 'Muscle Strain', confidence: 0.75, severity: 'mild' },
        { name: 'Poor Posture', confidence: 0.70, severity: 'mild' },
        { name: 'Cervical Issues', confidence: 0.50, severity: 'moderate' }
      ],
      recommendations: ['Apply heat', 'Gentle neck exercises', 'Improve posture'],
      precautions: ['Seek care if pain radiates to arms', 'Watch for numbness']
    },
    'joint pain': {
      possibleConditions: [
        { name: 'Osteoarthritis', confidence: 0.70, severity: 'moderate' },
        { name: 'Rheumatoid Arthritis', confidence: 0.60, severity: 'moderate' },
        { name: 'Sprain', confidence: 0.65, severity: 'mild' }
      ],
      recommendations: ['Rest the joint', 'Apply ice', 'Over-the-counter pain relievers'],
      precautions: ['Seek care if severe swelling', 'Watch for warmth and redness']
    },
    'muscle cramps': {
      possibleConditions: [
        { name: 'Electrolyte Imbalance', confidence: 0.70, severity: 'mild' },
        { name: 'Dehydration', confidence: 0.65, severity: 'mild' },
        { name: 'Overuse', confidence: 0.75, severity: 'mild' }
      ],
      recommendations: ['Stretch gently', 'Drink fluids', 'Massage the area'],
      precautions: ['Seek care if frequent', 'Check for mineral deficiencies']
    },
    'body pain': {
      possibleConditions: [
        { name: 'Viral Infection', confidence: 0.70, severity: 'mild' },
        { name: 'Fibromyalgia', confidence: 0.50, severity: 'moderate' },
        { name: 'Physical Exertion', confidence: 0.75, severity: 'mild' }
      ],
      recommendations: ['Rest', 'Warm bath', 'Over-the-counter pain relievers'],
      precautions: ['Seek care if persistent', 'Watch for fever']
    },
    dizziness: {
      possibleConditions: [
        { name: 'Vertigo', confidence: 0.65, severity: 'moderate' },
        { name: 'Low Blood Pressure', confidence: 0.60, severity: 'moderate' },
        { name: 'Dehydration', confidence: 0.70, severity: 'mild' }
      ],
      recommendations: ['Sit or lie down', 'Drink water', 'Rise slowly from sitting'],
      precautions: ['Seek care if with chest pain', 'Watch for fainting']
    },
    lightheadedness: {
      possibleConditions: [
        { name: 'Low Blood Pressure', confidence: 0.70, severity: 'mild' },
        { name: 'Dehydration', confidence: 0.65, severity: 'mild' },
        { name: 'Hypoglycemia', confidence: 0.60, severity: 'moderate' }
      ],
      recommendations: ['Sit down', 'Drink juice or water', 'Eat a snack'],
      precautions: ['Seek care if frequent', 'Watch for fainting']
    },
    'blurred vision': {
      possibleConditions: [
        { name: 'Eye Strain', confidence: 0.70, severity: 'mild' },
        { name: 'Migraine', confidence: 0.60, severity: 'moderate' },
        { name: 'Diabetes Related', confidence: 0.45, severity: 'high' }
      ],
      recommendations: ['Rest eyes', 'Check vision prescription', 'Reduce screen time'],
      precautions: ['Seek care if sudden onset', 'Watch for headache']
    },
    'sensitivity to light': {
      possibleConditions: [
        { name: 'Migraine', confidence: 0.80, severity: 'moderate' },
        { name: 'Eye Infection', confidence: 0.60, severity: 'moderate' },
        { name: 'Concussion', confidence: 0.50, severity: 'high' }
      ],
      recommendations: ['Rest in dark room', 'Wear sunglasses', 'Avoid screens'],
      precautions: ['Seek care if with severe headache', 'Watch for nausea']
    },
    'eye pain': {
      possibleConditions: [
        { name: 'Eye Strain', confidence: 0.70, severity: 'mild' },
        { name: 'Infection', confidence: 0.60, severity: 'moderate' },
        { name: 'Glaucoma', confidence: 0.40, severity: 'emergency' }
      ],
      recommendations: ['Rest eyes', 'Use artificial tears', 'Avoid rubbing'],
      precautions: ['Seek immediate care if severe', 'Watch for vision changes']
    },
    'sore throat': {
      possibleConditions: [
        { name: 'Viral Pharyngitis', confidence: 0.75, severity: 'mild' },
        { name: 'Strep Throat', confidence: 0.60, severity: 'moderate' },
        { name: 'Allergies', confidence: 0.65, severity: 'mild' }
      ],
      recommendations: ['Gargle salt water', 'Drink warm fluids', 'Use throat lozenges'],
      precautions: ['Seek care if with high fever', 'Watch for white patches']
    },
    'runny nose': {
      possibleConditions: [
        { name: 'Common Cold', confidence: 0.80, severity: 'mild' },
        { name: 'Allergies', confidence: 0.75, severity: 'mild' },
        { name: 'Sinus Infection', confidence: 0.55, severity: 'moderate' }
      ],
      recommendations: ['Use tissues', 'Stay hydrated', 'Use saline nasal spray'],
      precautions: ['Seek care if with fever', 'Watch for thick colored mucus']
    },
    'stuffy nose': {
      possibleConditions: [
        { name: 'Common Cold', confidence: 0.80, severity: 'mild' },
        { name: 'Allergies', confidence: 0.75, severity: 'mild' },
        { name: 'Sinus Congestion', confidence: 0.70, severity: 'mild' }
      ],
      recommendations: ['Use humidifier', 'Try nasal decongestant', 'Sleep elevated'],
      precautions: ['Seek care if lasts more than 10 days', 'Watch for facial pain']
    },
    sneezing: {
      possibleConditions: [
        { name: 'Allergies', confidence: 0.85, severity: 'mild' },
        { name: 'Common Cold', confidence: 0.70, severity: 'mild' },
        { name: 'Irritants', confidence: 0.60, severity: 'mild' }
      ],
      recommendations: ['Avoid allergens', 'Use antihistamines', 'Keep windows closed'],
      precautions: ['Seek care if with fever', 'Watch for persistent symptoms']
    },
    hoarseness: {
      possibleConditions: [
        { name: 'Laryngitis', confidence: 0.75, severity: 'mild' },
        { name: 'Viral Infection', confidence: 0.70, severity: 'mild' },
        { name: 'Voice Overuse', confidence: 0.80, severity: 'mild' }
      ],
      recommendations: ['Rest voice', 'Stay hydrated', 'Avoid whispering'],
      precautions: ['Seek care if lasts more than 2 weeks', 'Watch for pain']
    },
    'difficulty swallowing': {
      possibleConditions: [
        { name: 'Throat Infection', confidence: 0.70, severity: 'moderate' },
        { name: 'Allergic Reaction', confidence: 0.60, severity: 'high' },
        { name: 'Neurological Issue', confidence: 0.40, severity: 'high' }
      ],
      recommendations: ['Eat soft foods', 'Stay upright while eating', 'Take small bites'],
      precautions: ['Seek immediate care if severe', 'Watch for breathing difficulty']
    },
    'rapid heartbeat': {
      possibleConditions: [
        { name: 'Anxiety', confidence: 0.70, severity: 'moderate' },
        { name: 'Arrhythmia', confidence: 0.60, severity: 'high' },
        { name: 'Caffeine Overuse', confidence: 0.65, severity: 'mild' }
      ],
      recommendations: ['Practice deep breathing', 'Reduce caffeine', 'Rest'],
      precautions: ['Seek care if with chest pain', 'Watch for fainting']
    },
    'slow heartbeat': {
      possibleConditions: [
        { name: 'Athletic Heart', confidence: 0.70, severity: 'mild' },
        { name: 'Medication Effect', confidence: 0.60, severity: 'moderate' },
        { name: 'Heart Block', confidence: 0.50, severity: 'high' }
      ],
      recommendations: ['Monitor pulse', 'Stay hydrated', 'Avoid sudden exertion'],
      precautions: ['Seek care if with dizziness', 'Watch for fatigue']
    },
    'heart palpitations': {
      possibleConditions: [
        { name: 'Anxiety', confidence: 0.75, severity: 'moderate' },
        { name: 'Arrhythmia', confidence: 0.65, severity: 'high' },
        { name: 'Caffeine Sensitivity', confidence: 0.70, severity: 'mild' }
      ],
      recommendations: ['Reduce caffeine', 'Practice relaxation', 'Track episodes'],
      precautions: ['Seek care if frequent', 'Watch for chest pain']
    },
    'high blood pressure': {
      possibleConditions: [
        { name: 'Hypertension', confidence: 0.85, severity: 'moderate' },
        { name: 'Stress Response', confidence: 0.70, severity: 'mild' },
        { name: 'Medication Effect', confidence: 0.50, severity: 'moderate' }
      ],
      recommendations: ['Reduce salt intake', 'Exercise regularly', 'Manage stress'],
      precautions: ['Seek care if very high', 'Watch for headache']
    },
    'low blood pressure': {
      possibleConditions: [
        { name: 'Dehydration', confidence: 0.70, severity: 'mild' },
        { name: 'Medication Effect', confidence: 0.60, severity: 'moderate' },
        { name: 'Orthostatic Hypotension', confidence: 0.75, severity: 'mild' }
      ],
      recommendations: ['Stay hydrated', 'Rise slowly', 'Eat small frequent meals'],
      precautions: ['Seek care if with fainting', 'Watch for dizziness']
    },
    'cold extremities': {
      possibleConditions: [
        { name: 'Poor Circulation', confidence: 0.70, severity: 'mild' },
        { name: 'Anemia', confidence: 0.60, severity: 'moderate' },
        { name: 'Hypothyroidism', confidence: 0.55, severity: 'moderate' }
      ],
      recommendations: ['Keep warm', 'Exercise to improve circulation', 'Wear layers'],
      precautions: ['Seek care if persistent', 'Watch for color changes']
    },
    rash: {
      possibleConditions: [
        { name: 'Allergic Reaction', confidence: 0.70, severity: 'moderate' },
        { name: 'Contact Dermatitis', confidence: 0.75, severity: 'mild' },
        { name: 'Viral Exanthem', confidence: 0.60, severity: 'mild' }
      ],
      recommendations: ['Avoid scratching', 'Apply soothing lotion', 'Identify trigger'],
      precautions: ['Seek immediate care if with breathing difficulty', 'Watch for spreading']
    },
    itching: {
      possibleConditions: [
        { name: 'Dry Skin', confidence: 0.75, severity: 'mild' },
        { name: 'Allergies', confidence: 0.70, severity: 'mild' },
        { name: 'Eczema', confidence: 0.65, severity: 'moderate' }
      ],
      recommendations: ['Moisturize', 'Avoid hot showers', 'Use gentle soap'],
      precautions: ['Seek care if severe or widespread', 'Watch for infection signs']
    },
    hives: {
      possibleConditions: [
        { name: 'Allergic Reaction', confidence: 0.80, severity: 'moderate' },
        { name: 'Stress Response', confidence: 0.60, severity: 'mild' },
        { name: 'Food Allergy', confidence: 0.70, severity: 'moderate' }
      ],
      recommendations: ['Take antihistamine', 'Apply cool compress', 'Avoid trigger'],
      precautions: ['Seek emergency care if with breathing difficulty', 'Watch for swelling']
    },
    'excessive sweating': {
      possibleConditions: [
        { name: 'Hyperhidrosis', confidence: 0.70, severity: 'mild' },
        { name: 'Thyroid Issue', confidence: 0.60, severity: 'moderate' },
        { name: 'Menopause', confidence: 0.65, severity: 'mild' }
      ],
      recommendations: ['Stay hydrated', 'Use antiperspirant', 'Wear breathable fabrics'],
      precautions: ['Seek care if with fever', 'Watch for dehydration']
    },
    anxiety: {
      possibleConditions: [
        { name: 'Generalized Anxiety', confidence: 0.75, severity: 'moderate' },
        { name: 'Panic Disorder', confidence: 0.65, severity: 'moderate' },
        { name: 'Stress Response', confidence: 0.80, severity: 'mild' }
      ],
      recommendations: ['Practice deep breathing', 'Try meditation', 'Exercise regularly'],
      precautions: ['Seek care if interfering with daily life', 'Watch for depression']
    },
    depression: {
      possibleConditions: [
        { name: 'Major Depression', confidence: 0.70, severity: 'high' },
        { name: 'Situational Depression', confidence: 0.75, severity: 'moderate' },
        { name: 'Seasonal Affective', confidence: 0.60, severity: 'moderate' }
      ],
      recommendations: ['Seek professional help', 'Stay connected with loved ones', 'Exercise daily'],
      precautions: ['Seek immediate help if suicidal thoughts', 'Watch for isolation']
    },
    'mood swings': {
      possibleConditions: [
        { name: 'Bipolar Disorder', confidence: 0.50, severity: 'high' },
        { name: 'Hormonal Changes', confidence: 0.70, severity: 'mild' },
        { name: 'Stress', confidence: 0.75, severity: 'mild' }
      ],
      recommendations: ['Track mood patterns', 'Practice stress management', 'Maintain routine'],
      precautions: ['Seek care if severe swings', 'Watch for impulsive behavior']
    },
    insomnia: {
      possibleConditions: [
        { name: 'Stress-Related', confidence: 0.75, severity: 'mild' },
        { name: 'Sleep Apnea', confidence: 0.55, severity: 'moderate' },
        { name: 'Anxiety', confidence: 0.70, severity: 'moderate' }
      ],
      recommendations: ['Maintain sleep schedule', 'Avoid screens before bed', 'Try relaxation techniques'],
      precautions: ['Seek care if persistent', 'Watch for daytime sleepiness']
    },
    'excessive sleepiness': {
      possibleConditions: [
        { name: 'Sleep Apnea', confidence: 0.70, severity: 'moderate' },
        { name: 'Narcolepsy', confidence: 0.50, severity: 'moderate' },
        { name: 'Hypothyroidism', confidence: 0.60, severity: 'moderate' }
      ],
      recommendations: ['Maintain sleep schedule', 'Avoid driving when sleepy', 'Get fresh air'],
      precautions: ['Seek care if affecting daily activities', 'Watch for sleep attacks']
    },
    chills: {
      possibleConditions: [
        { name: 'Fever Onset', confidence: 0.80, severity: 'moderate' },
        { name: 'Viral Infection', confidence: 0.75, severity: 'moderate' },
        { name: 'Malaria', confidence: 0.40, severity: 'high' }
      ],
      recommendations: ['Keep warm with blankets', 'Drink warm fluids', 'Rest'],
      precautions: ['Seek care if with high fever', 'Watch for severe shaking']
    },
    sweating: {
      possibleConditions: [
        { name: 'Fever Breaking', confidence: 0.70, severity: 'mild' },
        { name: 'Anxiety', confidence: 0.65, severity: 'mild' },
        { name: 'Hyperthyroidism', confidence: 0.50, severity: 'moderate' }
      ],
      recommendations: ['Stay hydrated', 'Change to dry clothes', 'Rest in cool room'],
      precautions: ['Seek care if with chest pain', 'Watch for dehydration']
    },
    'weight loss': {
      possibleConditions: [
        { name: 'Hyperthyroidism', confidence: 0.60, severity: 'moderate' },
        { name: 'Diabetes', confidence: 0.55, severity: 'high' },
        { name: 'Dietary Change', confidence: 0.70, severity: 'mild' }
      ],
      recommendations: ['Monitor calorie intake', 'Eat nutrient-dense foods', 'Exercise appropriately'],
      precautions: ['Seek care if unintentional', 'Watch for other symptoms']
    },
    'weight gain': {
      possibleConditions: [
        { name: 'Hypothyroidism', confidence: 0.60, severity: 'moderate' },
        { name: 'Fluid Retention', confidence: 0.65, severity: 'moderate' },
        { name: 'Dietary Change', confidence: 0.75, severity: 'mild' }
      ],
      recommendations: ['Monitor diet', 'Increase physical activity', 'Track patterns'],
      precautions: ['Seek care if rapid', 'Watch for swelling']
    },
    'loss of appetite': {
      possibleConditions: [
        { name: 'Viral Infection', confidence: 0.70, severity: 'mild' },
        { name: 'Depression', confidence: 0.65, severity: 'moderate' },
        { name: 'Medication Side Effect', confidence: 0.60, severity: 'mild' }
      ],
      recommendations: ['Eat small frequent meals', 'Choose appealing foods', 'Stay hydrated'],
      precautions: ['Seek care if persistent', 'Watch for weight loss']
    },
    'excessive hunger': {
      possibleConditions: [
        { name: 'Diabetes', confidence: 0.60, severity: 'high' },
        { name: 'Hyperthyroidism', confidence: 0.55, severity: 'moderate' },
        { name: 'Stress Eating', confidence: 0.70, severity: 'mild' }
      ],
      recommendations: ['Eat balanced meals', 'Stay hydrated', 'Manage stress'],
      precautions: ['Seek care if with weight loss', 'Watch for other diabetes signs']
    },
    confusion: {
      possibleConditions: [
        { name: 'Dehydration', confidence: 0.60, severity: 'moderate' },
        { name: 'Infection', confidence: 0.65, severity: 'high' },
        { name: 'Medication Effect', confidence: 0.55, severity: 'moderate' }
      ],
      recommendations: ['Stay with someone', 'Drink water', 'Rest in familiar place'],
      precautions: ['Seek immediate care', 'Watch for sudden onset']
    },
    'memory problems': {
      possibleConditions: [
        { name: 'Stress', confidence: 0.75, severity: 'mild' },
        { name: 'Sleep Deprivation', confidence: 0.70, severity: 'mild' },
        { name: 'Early Dementia', confidence: 0.40, severity: 'high' }
      ],
      recommendations: ['Get adequate sleep', 'Reduce stress', 'Use memory aids'],
      precautions: ['Seek care if worsening', 'Watch for daily impact']
    },
    'difficulty concentrating': {
      possibleConditions: [
        { name: 'ADHD', confidence: 0.60, severity: 'moderate' },
        { name: 'Stress', confidence: 0.75, severity: 'mild' },
        { name: 'Sleep Deprivation', confidence: 0.70, severity: 'mild' }
      ],
      recommendations: ['Break tasks into smaller steps', 'Minimize distractions', 'Take breaks'],
      precautions: ['Seek care if affecting work/school', 'Watch for anxiety']
    },
    'double vision': {
      possibleConditions: [
        { name: 'Eye Muscle Problem', confidence: 0.60, severity: 'moderate' },
        { name: 'Neurological Issue', confidence: 0.65, severity: 'high' },
        { name: 'Diabetes Complication', confidence: 0.50, severity: 'high' }
      ],
      recommendations: ['Rest eyes', 'Cover one eye temporarily', 'Avoid driving'],
      precautions: ['Seek immediate care', 'Watch for headache or weakness']
    },
    numbness: {
      possibleConditions: [
        { name: 'Nerve Compression', confidence: 0.70, severity: 'moderate' },
        { name: 'Poor Circulation', confidence: 0.65, severity: 'mild' },
        { name: 'Diabetes Neuropathy', confidence: 0.50, severity: 'high' }
      ],
      recommendations: ['Change position', 'Move affected area', 'Massage gently'],
      precautions: ['Seek care if persistent', 'Watch for weakness']
    },
    tingling: {
      possibleConditions: [
        { name: 'Nerve Irritation', confidence: 0.70, severity: 'mild' },
        { name: 'Vitamin Deficiency', confidence: 0.60, severity: 'moderate' },
        { name: 'Anxiety', confidence: 0.65, severity: 'mild' }
      ],
      recommendations: ['Shake out affected limb', 'Check posture', 'Take B vitamins'],
      precautions: ['Seek care if widespread', 'Watch for progression']
    },
    tremors: {
      possibleConditions: [
        { name: 'Essential Tremor', confidence: 0.70, severity: 'mild' },
        { name: 'Parkinson\'s Disease', confidence: 0.50, severity: 'high' },
        { name: 'Caffeine Overuse', confidence: 0.65, severity: 'mild' }
      ],
      recommendations: ['Reduce caffeine', 'Practice relaxation', 'Use both hands for tasks'],
      precautions: ['Seek care if worsening', 'Watch for other Parkinson signs']
    },
    'loss of balance': {
      possibleConditions: [
        { name: 'Inner Ear Problem', confidence: 0.75, severity: 'moderate' },
        { name: 'Neurological Issue', confidence: 0.60, severity: 'high' },
        { name: 'Medication Effect', confidence: 0.65, severity: 'moderate' }
      ],
      recommendations: ['Use support when walking', 'Avoid sudden movements', 'Sit when dizzy'],
      precautions: ['Seek care if with headache', 'Watch for falls']
    },
    'coordination problems': {
      possibleConditions: [
        { name: 'Neurological Disorder', confidence: 0.65, severity: 'high' },
        { name: 'Inner Ear Issue', confidence: 0.60, severity: 'moderate' },
        { name: 'Medication Effect', confidence: 0.55, severity: 'moderate' }
      ],
      recommendations: ['Avoid activities requiring coordination', 'Rest', 'Stay seated'],
      precautions: ['Seek immediate care', 'Watch for worsening']
    },
    'slurred speech': {
      possibleConditions: [
        { name: 'Stroke', confidence: 0.70, severity: 'emergency' },
        { name: 'Neurological Disorder', confidence: 0.60, severity: 'high' },
        { name: 'Medication Effect', confidence: 0.50, severity: 'moderate' }
      ],
      recommendations: ['Sit down', 'Call for help immediately', 'Stay calm'],
      precautions: ['EMERGENCY - Call 911 immediately', 'Note time of onset']
    },
    'facial drooping': {
      possibleConditions: [
        { name: 'Stroke', confidence: 0.85, severity: 'emergency' },
        { name: 'Bell\'s Palsy', confidence: 0.70, severity: 'moderate' },
        { name: 'Facial Nerve Issue', confidence: 0.60, severity: 'moderate' }
      ],
      recommendations: ['Call emergency immediately', 'Note time of onset', 'Stay calm'],
      precautions: ['EMERGENCY - Call 911 immediately', 'Do not delay seeking care']
    },
    seizures: {
      possibleConditions: [
        { name: 'Epilepsy', confidence: 0.75, severity: 'emergency' },
        { name: 'Febrile Seizure', confidence: 0.70, severity: 'emergency' },
        { name: 'Brain Injury', confidence: 0.60, severity: 'emergency' }
      ],
      recommendations: ['Clear area of objects', 'Do not restrain', 'Time the seizure', 'Turn on side after'],
      precautions: ['EMERGENCY - Call 911', 'Seek care after first seizure']
    },
    'shoulder pain': {
      possibleConditions: [
        { name: 'Rotator Cuff Injury', confidence: 0.70, severity: 'moderate' },
        { name: 'Frozen Shoulder', confidence: 0.65, severity: 'moderate' },
        { name: 'Muscle Strain', confidence: 0.75, severity: 'mild' }
      ],
      recommendations: ['Rest arm', 'Apply ice', 'Do gentle range of motion'],
      precautions: ['Seek care if severe', 'Watch for limited movement']
    },
    'muscle stiffness': {
      possibleConditions: [
        { name: 'Overuse', confidence: 0.75, severity: 'mild' },
        { name: 'Arthritis', confidence: 0.60, severity: 'moderate' },
        { name: 'Fibromyalgia', confidence: 0.50, severity: 'moderate' }
      ],
      recommendations: ['Gentle stretching', 'Warm bath', 'Over-the-counter pain relievers'],
      precautions: ['Seek care if persistent', 'Watch for morning stiffness']
    },
    'joint swelling': {
      possibleConditions: [
        { name: 'Arthritis', confidence: 0.75, severity: 'moderate' },
        { name: 'Sprain', confidence: 0.70, severity: 'moderate' },
        { name: 'Gout', confidence: 0.60, severity: 'moderate' }
      ],
      recommendations: ['Apply ice', 'Elevate joint', 'Rest'],
      precautions: ['Seek care if severe', 'Watch for warmth and redness']
    },
    'limited range of motion': {
      possibleConditions: [
        { name: 'Arthritis', confidence: 0.70, severity: 'moderate' },
        { name: 'Injury', confidence: 0.75, severity: 'moderate' },
        { name: 'Muscle Contracture', confidence: 0.55, severity: 'moderate' }
      ],
      recommendations: ['Physical therapy', 'Gentle stretching', 'Heat before activity'],
      precautions: ['Seek care if worsening', 'Watch for pain with movement']
    },
    redness: {
      possibleConditions: [
        { name: 'Inflammation', confidence: 0.75, severity: 'mild' },
        { name: 'Allergic Reaction', confidence: 0.70, severity: 'moderate' },
        { name: 'Infection', confidence: 0.65, severity: 'moderate' }
      ],
      recommendations: ['Apply cool compress', 'Avoid irritants', 'Keep area clean'],
      precautions: ['Seek care if spreading', 'Watch for warmth']
    },
    bruising: {
      possibleConditions: [
        { name: 'Minor Trauma', confidence: 0.80, severity: 'mild' },
        { name: 'Blood Disorder', confidence: 0.50, severity: 'high' },
        { name: 'Medication Effect', confidence: 0.60, severity: 'moderate' }
      ],
      recommendations: ['Apply ice', 'Elevate area', 'Rest'],
      precautions: ['Seek care if frequent', 'Watch for large bruises']
    },
    'dry skin': {
      possibleConditions: [
        { name: 'Weather Related', confidence: 0.75, severity: 'mild' },
        { name: 'Eczema', confidence: 0.60, severity: 'moderate' },
        { name: 'Hypothyroidism', confidence: 0.50, severity: 'moderate' }
      ],
      recommendations: ['Moisturize regularly', 'Use gentle soap', 'Stay hydrated'],
      precautions: ['Seek care if severe cracking', 'Watch for infection']
    },
    'oily skin': {
      possibleConditions: [
        { name: 'Hormonal Changes', confidence: 0.70, severity: 'mild' },
        { name: 'Genetics', confidence: 0.75, severity: 'mild' },
        { name: 'Diet Related', confidence: 0.60, severity: 'mild' }
      ],
      recommendations: ['Gentle cleansing', 'Oil-free products', 'Stay hydrated'],
      precautions: ['Seek care if with acne', 'Watch for skin changes']
    },
    'yellow skin': {
      possibleConditions: [
        { name: 'Jaundice', confidence: 0.85, severity: 'emergency' },
        { name: 'Liver Problem', confidence: 0.75, severity: 'high' },
        { name: 'Carotenemia', confidence: 0.50, severity: 'mild' }
      ],
      recommendations: ['Seek medical evaluation', 'Stay hydrated', 'Rest'],
      precautions: ['Seek immediate care', 'Watch for dark urine']
    },
    'pale skin': {
      possibleConditions: [
        { name: 'Anemia', confidence: 0.75, severity: 'moderate' },
        { name: 'Shock', confidence: 0.60, severity: 'emergency' },
        { name: 'Poor Circulation', confidence: 0.65, severity: 'moderate' }
      ],
      recommendations: ['Check iron levels', 'Stay warm', 'Rest'],
      precautions: ['Seek care if with dizziness', 'Watch for rapid heartbeat']
    },
    irritability: {
      possibleConditions: [
        { name: 'Stress', confidence: 0.75, severity: 'mild' },
        { name: 'Sleep Deprivation', confidence: 0.70, severity: 'mild' },
        { name: 'Hormonal Changes', confidence: 0.65, severity: 'mild' }
      ],
      recommendations: ['Practice stress management', 'Improve sleep', 'Exercise'],
      precautions: ['Seek care if severe', 'Watch for mood disorder signs']
    },
    stress: {
      possibleConditions: [
        { name: 'Acute Stress', confidence: 0.80, severity: 'mild' },
        { name: 'Chronic Stress', confidence: 0.75, severity: 'moderate' },
        { name: 'Burnout', confidence: 0.60, severity: 'high' }
      ],
      recommendations: ['Practice relaxation techniques', 'Exercise', 'Take breaks'],
      precautions: ['Seek care if persistent', 'Watch for physical symptoms']
    },
    'panic attacks': {
      possibleConditions: [
        { name: 'Panic Disorder', confidence: 0.80, severity: 'high' },
        { name: 'Anxiety Disorder', confidence: 0.75, severity: 'moderate' },
        { name: 'Stress Response', confidence: 0.70, severity: 'moderate' }
      ],
      recommendations: ['Practice grounding techniques', 'Deep breathing', 'Seek therapy'],
      precautions: ['Seek care if frequent', 'Watch for avoidance behaviors']
    },
    'excessive worry': {
      possibleConditions: [
        { name: 'Generalized Anxiety', confidence: 0.80, severity: 'moderate' },
        { name: 'Stress', confidence: 0.75, severity: 'mild' },
        { name: 'OCD', confidence: 0.50, severity: 'moderate' }
      ],
      recommendations: ['Limit caffeine', 'Practice mindfulness', 'Challenge negative thoughts'],
      precautions: ['Seek care if interfering with life', 'Watch for depression']
    },
    'loss of interest': {
      possibleConditions: [
        { name: 'Depression', confidence: 0.80, severity: 'high' },
        { name: 'Burnout', confidence: 0.70, severity: 'moderate' },
        { name: 'Hormonal Changes', confidence: 0.55, severity: 'moderate' }
      ],
      recommendations: ['Try small enjoyable activities', 'Connect with others', 'Seek counseling'],
      precautions: ['Seek professional help', 'Watch for isolation']
    },
    gas: {
      possibleConditions: [
        { name: 'Dietary Trigger', confidence: 0.80, severity: 'mild' },
        { name: 'IBS', confidence: 0.60, severity: 'moderate' },
        { name: 'Lactose Intolerance', confidence: 0.65, severity: 'mild' }
      ],
      recommendations: ['Avoid trigger foods', 'Eat slowly', 'Try simethicone'],
      precautions: ['Seek care if with severe pain', 'Watch for constipation']
    },
    'blood in stool': {
      possibleConditions: [
        { name: 'Hemorrhoids', confidence: 0.70, severity: 'moderate' },
        { name: 'Anal Fissure', confidence: 0.65, severity: 'mild' },
        { name: 'Colon Issue', confidence: 0.50, severity: 'high' }
      ],
      recommendations: ['Increase fiber', 'Stay hydrated', 'Avoid straining'],
      precautions: ['Seek care if persistent', 'Watch for dark tarry stool']
    },
    'chest congestion': {
      possibleConditions: [
        { name: 'Bronchitis', confidence: 0.75, severity: 'moderate' },
        { name: 'Pneumonia', confidence: 0.60, severity: 'high' },
        { name: 'Common Cold', confidence: 0.70, severity: 'mild' }
      ],
      recommendations: ['Stay hydrated', 'Use expectorant', 'Humidifier'],
      precautions: ['Seek care if with fever', 'Watch for breathing difficulty']
    },
    migraine: {
      possibleConditions: [
        { name: 'Migraine with Aura', confidence: 0.75, severity: 'moderate' },
        { name: 'Tension Headache', confidence: 0.60, severity: 'moderate' },
        { name: 'Cluster Headache', confidence: 0.40, severity: 'severe' }
      ],
      recommendations: ['Rest in dark quiet room', 'Apply cold compress', 'Stay hydrated'],
      precautions: ['Seek care if first severe headache', 'Watch for vision changes']
    }
  };

  // Comprehensive chat response knowledge base
  chatKnowledgeBase = {
    general: {
      greetings: [
        'Hello! I\'m your AI Health Assistant. I can help with symptoms, medicines, nutrition, exercise, and wellness tips. What would you like to know?',
        'Hi there! I\'m here to help with your health questions. Ask me about symptoms, treatments, diet, fitness, or mental wellness.',
        'Welcome! I\'m your personal health assistant. What health topic can I help you with today?'
      ],
      fallback: 'I want to help you better. Could you tell me more specifically what you\'re looking for? For example:\n\n🏥 Symptoms and conditions\n💊 Medicines and treatments\n🥗 Diet and nutrition\n🏃 Exercise and fitness\n🧠 Mental health and wellness'
    },
    
    // Cold & Flu
    cold: {
      keywords: ['cold', 'runny nose', 'stuffy nose', 'sneezing', 'sore throat', 'common cold'],
      responses: [
        `Common cold symptoms include:\n• Runny or stuffy nose\n• Sneezing\n• Sore throat\n• Mild cough\n• Mild fatigue\n• Low-grade fever\n\n🏠 Home remedies:\n• Rest and sleep\n• Drink warm fluids (tea, soup)\n• Use saline nasal spray\n• Gargle with salt water\n• Humidifier or steam inhalation\n• Vitamin C and zinc supplements\n\n💊 Over-the-counter options:\n• Decongestants (pseudoephedrine, phenylephrine)\n• Antihistamines for runny nose\n• Pain relievers (acetaminophen, ibuprofen)\n• Throat lozenges\n\n⚠️ See a doctor if:\n• Fever exceeds 101°F (38.3°C)\n• Symptoms last more than 10 days\n• Severe sinus pain\n• Ear pain or drainage\n• Difficulty breathing`,
        `The common cold is a viral infection of your nose and throat. It\'s usually harmless, although it might not feel that way.\n\n📅 Duration: Most colds last 7-10 days\n\n🦠 Causes: 200+ viruses, most commonly rhinovirus\n\n🛡️ Prevention:\n• Wash hands frequently\n• Avoid touching face\n• Stay away from sick people\n• Keep immune system strong\n\n🥣 Comfort foods:\n• Chicken soup\n• Ginger tea\n• Honey (for adults, not children under 1)\n• Warm salt water gargles`
      ]
    },
    
    // Flu
    flu: {
      keywords: ['flu', 'influenza', 'body ache', 'fever', 'chills', 'high fever'],
      responses: [
        `Flu symptoms are more severe than cold:\n• Sudden high fever (100-104°F)\n• Severe body aches\n• Chills and sweats\n• Headache\n• Dry cough\n• Extreme fatigue\n• Weakness\n\n🩺 Treatment:\n• Rest is essential\n• Stay hydrated\n• Antiviral medications (Tamiflu) within 48 hours\n• Fever reducers (acetaminophen, ibuprofen)\n\n🚨 When to seek emergency care:\n• Difficulty breathing\n• Chest pain\n• Sudden dizziness\n• Severe vomiting\n• Confusion\n• Symptoms improve then worsen\n\n💉 Prevention: Annual flu vaccine is recommended for everyone 6 months and older.`,
        `Influenza (flu) is a serious respiratory illness that can lead to hospitalization.\n\n📊 Flu vs Cold:\n| Feature | Cold | Flu |\n|---------|------|-----|\n| Onset | Gradual | Sudden |\n| Fever | Rare | Common, high |\n| Aches | Mild | Severe |\n| Fatigue | Mild | Severe |\n| Cough | Mild | Can be severe |\n\n🦠 Types: Influenza A, B, C\n\n🕐 Contagious period: 1 day before symptoms to 5-7 days after`
      ]
    },
    
    // COVID-19
    covid: {
      keywords: ['covid', 'coronavirus', 'covid-19', 'covid19', 'sars'],
      responses: [
        `COVID-19 symptoms vary but commonly include:\n• Fever or chills\n• Cough\n• Shortness of breath\n• Fatigue\n• Muscle or body aches\n• Headache\n• Loss of taste or smell\n• Sore throat\n• Congestion\n• Nausea or vomiting\n• Diarrhea\n\n🩺 Testing:\n• PCR tests (most accurate)\n• Rapid antigen tests\n• At-home test kits\n\n🏠 Treatment for mild cases:\n• Rest\n• Hydration\n• Fever reducers\n• Monitor oxygen levels\n\n🚨 Seek emergency care for:\n• Trouble breathing\n• Persistent chest pain\n• Confusion\n• Inability to wake\n• Bluish lips/face\n\n💉 Vaccination and boosters are recommended.`,
        `COVID-19 is caused by the SARS-CoV-2 virus. It spreads through respiratory droplets.\n\n🛡️ Prevention:\n• Stay up to date with vaccines\n• Wear masks in high-risk areas\n• Improve ventilation\n• Wash hands frequently\n• Avoid close contact with sick people\n\n📊 Long COVID: Some people experience symptoms lasting weeks or months after infection.\n\n🩺 Who\'s at higher risk:\n• Older adults\n• People with chronic conditions\n• Immunocompromised individuals`
      ]
    },
    
    // Fever
    fever: {
      keywords: ['fever', 'high temperature', 'hot', 'burning up', 'body hot'],
      responses: [
        `Fever is a body temperature above the normal range (98.6°F or 37°C).\n\n🌡️ Fever levels:\n• Low-grade: 99.1-100.4°F (37.3-38°C)\n• Moderate: 100.5-102.2°F (38.1-39°C)\n• High: 102.3-104°F (39.1-40°C)\n• Dangerous: Above 104°F (40°C)\n\n🏠 Home treatment:\n• Rest and drink plenty of fluids\n• Light clothing\n• Lukewarm sponge bath\n• Fever reducers (acetaminophen, ibuprofen)\n\n⚠️ When to see a doctor:\n• Infants under 3 months: 100.4°F+\n• Adults: 103°F+\n• Fever lasting more than 3 days\n• With severe headache, rash, stiff neck\n• With difficulty breathing\n\n💡 Note: Fever is the body\'s natural defense mechanism against infection.`,
        `Managing fever effectively:\n\n💊 Medications:\n• Acetaminophen (Tylenol): Every 4-6 hours\n• Ibuprofen (Advil, Motrin): Every 6-8 hours\n• Do NOT give aspirin to children/teens\n• Alternate acetaminophen and ibuprofen if needed\n\n🍵 Hydration tips:\n• Water\n• Electrolyte drinks\n• Clear broths\n• Ice chips\n\n🚨 Danger signs in children:\n• Difficulty waking\n• Rash\n• Stiff neck\n• Trouble breathing\n• Blue lips\n• Severe headache`
      ]
    },
    
    // Headache
    headache: {
      keywords: ['headache', 'head pain', 'migraine', 'throbbing head', 'head hurts'],
      responses: [
        `Types of headaches and their characteristics:\n\n1️⃣ Tension Headache (most common)\n• Dull, aching head pain\n• Tightness across forehead\n• Sensitivity in scalp, neck, shoulders\n• Often stress-related\n\n2️⃣ Migraine\n• Throbbing or pulsing pain\n• Usually one side of head\n• Sensitivity to light/sound\n• Nausea/vomiting\n• Aura (visual disturbances) sometimes\n\n3️⃣ Cluster Headache\n• Severe, one-sided pain around eye\n• Occurs in patterns/clusters\n• Watering eye, nasal congestion\n\n💡 Relief methods:\n• Rest in quiet, dark room\n• Cold or warm compress\n• Hydration\n• Caffeine (in small amounts)\n• Over-the-counter pain relievers\n\n⚠️ Seek immediate care for:\n• "Thunderclap" sudden severe headache\n• Headache with fever, stiff neck\n• After head injury\n• Worsening pattern`,
        `Preventing headaches:\n\n🧘 Lifestyle changes:\n• Manage stress (meditation, yoga)\n• Regular sleep schedule\n• Stay hydrated (dehydration triggers headaches)\n• Regular meals (don\'t skip)\n• Limit caffeine and alcohol\n• Eye strain breaks (20-20-20 rule)\n• Good posture\n• Regular exercise\n\n🍽️ Dietary triggers to avoid:\n• Aged cheeses\n• Processed meats (nitrates)\n• MSG\n• Artificial sweeteners\n• Alcohol (especially red wine)\n• Chocolate\n• Caffeine withdrawal\n\n💊 For chronic migraines, preventive medications are available. Talk to your doctor.`,
        `Understanding migraines:\n\n📊 Statistics:\n• 12% of population affected\n• 3x more common in women\n• Often hereditary\n\n🎯 Common triggers:\n• Hormonal changes\n• Stress\n• Certain foods\n• Weather changes\n• Bright lights\n• Strong smells\n• Lack of sleep\n• Dehydration\n\n💊 Treatment options:\n• Triptans (sumatriptan)\n• NSAIDs (ibuprofen, naproxen)\n• Anti-nausea medications\n• Preventive medications (beta-blockers, antidepressants, anti-seizure meds)\n• CGRP inhibitors (newer option)\n\n🧠 When to see a specialist:\n• Headaches >15 days/month\n• Significantly impact daily life\n• Not responding to OTC medications`
      ]
    },
    
    // Stomach & Digestive
    stomach: {
      keywords: ['stomach', 'stomach pain', 'abdominal pain', 'belly ache', 'tummy pain', 'digestive'],
      responses: [
        `Common causes of stomach/abdominal pain:\n\n1️⃣ Indigestion/Dyspepsia\n• Burning in upper abdomen\n• Bloating, nausea\n• After eating\n\n2️⃣ Gastritis\n• Inflammation of stomach lining\n• Burning ache\n• Nausea, vomiting\n\n3️⃣ GERD/Acid Reflux\n• Burning chest pain (heartburn)\n• Sour taste in mouth\n• Worse when lying down\n\n4️⃣ Stomach Ulcer\n• Burning pain in stomach\n• Better/worse with eating\n• Nausea, weight loss\n\n5️⃣ Food Poisoning\n• Sudden onset\n• Nausea, vomiting, diarrhea\n• Cramps\n\n🏠 Home care:\n• BRAT diet (Bananas, Rice, Applesauce, Toast)\n• Clear liquids\n• Avoid fatty, spicy, acidic foods\n• Rest\n\n🚨 Seek emergency care for:\n• Severe, sudden pain\n• Pain with fever\n• Vomiting blood\n• Black, tarry stools\n• Rigid abdomen\n• Pain after injury`
      ]
    },
    
    // Nausea & Vomiting
    nausea: {
      keywords: ['nausea', 'vomiting', 'throwing up', 'feel sick', 'queasy', 'upset stomach'],
      responses: [
        `Managing nausea and vomiting:\n\nCommon causes:\n• Viral infections\n• Food poisoning\n• Motion sickness\n• Pregnancy\n• Medications\n• Stress/anxiety\n• Migraines\n\n🏠 Immediate relief:\n• Sip clear liquids slowly\n• Ginger tea or ginger chews\n• Peppermint tea\n• Crackers or dry toast\n• Fresh air\n• Acupressure (P6 point on wrist)\n• Avoid strong odors\n\n🍽️ Gradual reintroduction of foods:\n1. Clear liquids (water, broth, electrolyte drinks)\n2. Bland foods (crackers, toast, rice)\n3. BRAT diet\n4. Regular diet as tolerated\n\n💊 Over-the-counter options:\n• Dimenhydrinate (Dramamine)\n• Meclizine (Bonine)\n• Bismuth subsalicylate (Pepto-Bismol)\n\n⚠️ When to see a doctor:\n• Vomiting >24 hours\n• Signs of dehydration\n• Blood in vomit\n• Severe abdominal pain\n• Head injury before vomiting`,
        `Preventing nausea:\n\n🚗 Motion sickness prevention:\n• Sit in front seat (car) or over wings (plane)\n• Look at horizon\n• Fresh air\n• Avoid reading\n• Take medication 30 min before travel\n\n🤰 Pregnancy nausea:\n• Eat small, frequent meals\n• Keep crackers by bedside\n• Ginger supplements\n• Vitamin B6\n• Avoid triggers\n\n💊 Prescription options for severe nausea:\n• Ondansetron (Zofran)\n• Promethazine\n• Prochlorperazine\n\n🌿 Natural remedies:\n• Ginger (tea, capsules, chews)\n• Peppermint\n• Chamomile tea\n• Lemon\n• Acupuncture/acupressure`
      ]
    },
    
    // Diarrhea
    diarrhea: {
      keywords: ['diarrhea', 'loose stools', 'watery stool', 'frequent bowel', 'runs'],
      responses: [
        `Managing diarrhea:\n\nMost cases resolve in 1-2 days. The main concern is dehydration.\n\n💧 Hydration is key:\n• Water\n• Oral rehydration solutions (Pedialyte)\n• Clear broths\n• Diluted fruit juices\n• Avoid caffeine and alcohol\n\n🍽️ Dietary approach:\n• BRAT diet initially\n• Avoid fatty, spicy, dairy foods\n• Gradually return to normal diet\n\n💊 Over-the-counter options:\n• Loperamide (Imodium) - for non-infectious diarrhea\n• Bismuth subsalicylate (Pepto-Bismol)\n\n⚠️ When to see a doctor:\n• Lasts more than 2 days (adults) or 24 hours (children)\n• Severe abdominal pain\n• Blood or black stools\n• Fever >102°F\n• Signs of dehydration\n• Recent travel\n• Recent antibiotic use\n\n🦠 Common causes:\n• Viral infection (norovirus, rotavirus)\n• Bacterial infection (E. coli, Salmonella)\n• Food intolerance\n• Medications\n• IBS`
      ]
    },
    
    // Constipation
    constipation: {
      keywords: ['constipation', 'can\'t poop', 'hard stool', 'infrequent bowel', 'blocked up'],
      responses: [
        `Relieving constipation:\n\n📊 Normal bowel habits:\n• Vary from 3 times/day to 3 times/week\n• Concern if sudden change or <3/week with straining\n\n🍽️ Dietary solutions:\n• Increase fiber gradually (25-35g/day)\n  - Fruits (prunes, apples, pears)\n  - Vegetables\n  - Whole grains\n  - Legumes\n• Drink plenty of water (8+ glasses)\n• Prune juice (natural laxative)\n\n🏃 Lifestyle changes:\n• Regular exercise\n• Don\'t ignore urge to go\n• Establish bathroom routine\n• Proper toilet posture (footstool helps)\n• Reduce stress\n\n💊 Over-the-counter options:\n• Bulk-forming: Psyllium (Metamucil), Methylcellulose (Citrucel)\n• Osmotic: Magnesium citrate, Milk of magnesia\n• Stool softeners: Docusate (Colace)\n• Stimulant: Senna, Bisacodyl\n\n⚠️ When to see a doctor:\n• Sudden onset in older adult\n• Severe pain with vomiting\n• Blood in stool\n• Unexplained weight loss\n• >2 weeks without relief`,
        `Understanding constipation causes:\n\nCommon causes:\n• Low fiber diet\n• Dehydration\n• Lack of exercise\n• Medications (opioids, antacids, antidepressants, iron)\n• Stress\n• Travel\n• Ignoring urge\n• Pregnancy\n• Hypothyroidism\n• IBS\n\n🚫 Foods that can worsen:\n• Processed foods\n• Cheese and dairy\n• Fried foods\n• Red meat\n• Alcohol\n\n🧘 Gentle exercises:\n• Walking\n• Yoga poses (child\'s pose, seated twist)\n• Abdominal massage\n\n💡 Tip: Prunes contain sorbitol and fiber - very effective natural laxative!`
      ]
    },
    
    // Medicine - General
    medicine: {
      keywords: ['medicine', 'medication', 'drug', 'pill', 'tablet', 'capsule', 'prescription'],
      responses: [
        `Medication safety guidelines:\n\n📋 General principles:\n• Take exactly as prescribed\n• Don\'t skip or double doses\n• Complete full course (antibiotics)\n• Don\'t share medications\n• Store properly (cool, dry, away from children)\n• Check expiration dates\n• Keep a medication list\n\n⏰ Taking medications:\n• Set alarms/reminders\n• Use pill organizers\n• Link to daily routines\n• With food vs. empty stomach matters!\n\n⚠️ Drug interactions to avoid:\n• Grapefruit juice (affects many drugs)\n• Alcohol (dangerous with many meds)\n• Certain supplements\n• Multiple NSAIDs together\n\n🗂️ Types of medications:\n• OTC (Over-the-counter): No prescription needed\n• Prescription: Doctor\'s authorization required\n• Generic: Same active ingredient, lower cost\n• Brand name: Original manufacturer\n\n💊 Always consult pharmacist or doctor with questions!`,
        `Understanding medication labels:\n\n📖 How to read:\n• Generic vs. brand name\n• Dosage strength\n• Directions (how much, how often, when)\n• Warnings\n• Storage instructions\n• Expiration date\n\n🕐 Common directions:\n• QD/QHS - Once daily/at bedtime\n• BID - Twice daily\n• TID - Three times daily\n• QID - Four times daily\n• PRN - As needed\n• AC/PC - Before meals/after meals\n\n⚠️ Red flag symptoms - seek help:\n• Difficulty breathing\n• Swelling of face/throat\n• Severe rash\n• Rapid heartbeat\n• Severe dizziness\n\n👶 Special populations:\n• Children: Weight-based dosing\n• Elderly: Start low, go slow\n• Pregnant women: Category A, B, C, D, X\n• Breastfeeding: Transfer to milk possible`
      ]
    },
    
    // Pain relievers
    painRelievers: {
      keywords: ['painkiller', 'pain reliever', 'acetaminophen', 'paracetamol', 'tylenol', 'ibuprofen', 'advil', 'motrin', 'aspirin', 'aleve', 'naproxen'],
      responses: [
        `Over-the-counter pain relievers:\n\n1️⃣ Acetaminophen (Tylenol, Paracetamol)\n✅ Good for: Fever, mild pain, headaches\n⚠️ Max 3,000mg/day (4,000mg previously, but lower now recommended)\n❌ Liver damage risk - avoid alcohol\n👶 Safe for children in proper doses\n\n2️⃣ Ibuprofen (Advil, Motrin)\n✅ Good for: Inflammation, menstrual cramps, fever, pain\n⚠️ Take with food to protect stomach\n❌ Avoid with kidney disease, ulcers, blood thinners\n\n3️⃣ Naproxen (Aleve)\n✅ Good for: Longer-lasting relief (12 hours)\n⚠️ Take with food\n❌ Same cautions as ibuprofen\n\n4️⃣ Aspirin\n✅ Good for: Pain, heart protection (low dose)\n⚠️ Blood thinning effect\n❌ Never give to children/teens (Reye\'s syndrome risk)\n\n🎯 Choosing the right one:\n• Headache/fever: Acetaminophen\n• Inflammation/sprain: Ibuprofen or naproxen\n• Stomach sensitive: Acetaminophen\n• Heart issues: Avoid NSAIDs, use acetaminophen\n\n⚠️ Never combine multiple NSAIDs together`,
        `Pain reliever safety:\n\n🚫 Maximum daily doses:\n• Acetaminophen: 3,000mg (some say 4,000mg)\n• Ibuprofen: 1,200mg OTC (2,400mg prescription)\n• Naproxen: 660mg OTC\n\n💊 Combination cautions:\n• Many cold/flu meds contain acetaminophen - don\'t double dose!\n• Check labels carefully\n• "APAP" on label = acetaminophen\n\n🩺 When to avoid NSAIDs (ibuprofen, naproxen, aspirin):\n• History of stomach ulcers\n• Kidney disease\n• Taking blood thinners\n• Late pregnancy (3rd trimester)\n• Heart disease risk\n\n🩺 When to avoid acetaminophen:\n• Liver disease\n• Heavy alcohol use\n\n🕐 Taking schedule:\n• Acetaminophen: Every 4-6 hours\n• Ibuprofen: Every 6-8 hours\n• Naproxen: Every 8-12 hours\n\n🌡️ For fever in children:\n• Acetaminophen: Every 4-6 hours\n• Ibuprofen: Every 6-8 hours (age 6 months+)\n• Can alternate if needed\n• Use weight-based dosing`
      ]
    },
    
    // Vitamins & Supplements
    vitamins: {
      keywords: ['vitamin', 'supplement', 'multivitamin', 'vitamin d', 'vitamin c', 'b12', 'fish oil', 'omega-3', 'magnesium', 'zinc', 'iron'],
      responses: [
        `Essential vitamins and minerals:\n\n🔸 Vitamin D\n• Bone health, immune function\n• Sources: Sunlight, fatty fish, fortified foods\n• Recommended: 600-800 IU/day\n• Deficiency common, especially in winter\n\n🔸 Vitamin C\n• Immune support, skin health\n• Sources: Citrus, berries, peppers\n• Recommended: 75-90mg/day\n• Excess not harmful (water-soluble)\n\n🔸 B-Complex\n• Energy, nerve function, red blood cells\n• B12 especially important for vegetarians/vegans\n• Sources: Meat, eggs, fortified cereals\n\n🔸 Vitamin A\n• Vision, immune system\n• Sources: Carrots, sweet potatoes, liver\n• Fat-soluble (can build up)\n\n🔸 Vitamin E\n• Antioxidant, skin health\n• Sources: Nuts, seeds, vegetable oils\n\n🔸 Vitamin K\n• Blood clotting, bone health\n• Sources: Leafy greens\n\n💊 Supplement tips:\n• Food first, supplements second\n• Fat-soluble (A, D, E, K) with fatty foods\n• Water-soluble (B, C) anytime\n• Check interactions with medications\n• Quality matters - look for USP verified`,
        `Minerals your body needs:\n\n🔹 Calcium\n• Bone and teeth health\n• Muscle function, nerve signaling\n• Sources: Dairy, leafy greens, fortified foods\n• Recommended: 1,000-1,200mg/day\n• Take with Vitamin D for absorption\n\n🔹 Iron\n• Oxygen transport in blood\n• Sources: Red meat, beans, spinach\n• Deficiency common in women\n• Take with vitamin C, avoid with calcium\n• Can cause constipation\n\n🔹 Magnesium\n• 300+ biochemical reactions\n• Muscle and nerve function\n• Sources: Nuts, seeds, whole grains\n• Recommended: 310-420mg/day\n• Many people deficient\n\n🔹 Zinc\n• Immune function, wound healing\n• Sources: Meat, shellfish, legumes\n• Recommended: 8-11mg/day\n\n🔹 Potassium\n• Heart rhythm, muscle contractions\n• Sources: Bananas, potatoes, avocados\n• Important for blood pressure\n\n⚠️ High doses can be harmful - consult doctor\n🩺 Blood tests can check levels`,
        `Popular supplements - what the science says:\n\n🐟 Fish Oil/Omega-3\n✅ Strong evidence for: Heart health, lowering triglycerides\n💊 Typical dose: 1,000-2,000mg EPA+DHA\n📝 Take with meals to reduce fishy burps\n\n🌿 Probiotics\n✅ Good for: Gut health, antibiotic recovery\n💊 Look for multiple strains, CFU count\n📝 Refrigerated often more potent\n\n🦴 Glucosamine/Chondroitin\n⚠️ Mixed evidence for joint health\n💊 May help some with osteoarthritis\n📝 Takes 2-3 months to see effect\n\n🧠 Ginkgo Biloba\n❌ Limited evidence for memory\n⚠️ Can interact with blood thinners\n\n💊 CoQ10\n✅ May help with statin side effects\n✅ Heart health\n💊 Dose: 100-200mg/day\n\n🌱 Turmeric/Curcumin\n✅ Anti-inflammatory properties\n💊 Take with black pepper for absorption\n\n⚠️ Always discuss with doctor, especially if taking medications`
      ]
    },
    
    // Sleep
    sleep: {
      keywords: ['sleep', 'insomnia', 'can\'t sleep', 'trouble sleeping', 'poor sleep', 'sleep better', 'sleep tips'],
      responses: [
        `Improving sleep quality:\n\n🌙 Sleep hygiene - the foundation:\n• Consistent schedule (same bedtime/wake time)\n• Bedroom temperature: 65-68°F (18-20°C)\n• Dark room (blackout curtains, eye mask)\n• Quiet (white noise machine, earplugs)\n• Comfortable mattress and pillows\n\n📱 Technology rules:\n• No screens 1 hour before bed\n• Blue light filters if must use\n• Keep phone out of bedroom\n• Use alarm clock instead of phone\n\n☕ Daily habits:\n• No caffeine after 2 PM\n• Limit alcohol (disrupts sleep)\n• Regular exercise (but not within 3 hours of bed)\n• Get morning sunlight\n• Avoid heavy meals before bed\n\n🧘 Relaxation techniques:\n• Deep breathing (4-7-8 method)\n• Progressive muscle relaxation\n• Meditation or mindfulness\n• Gentle yoga or stretching\n• Reading physical books\n• Warm bath 1-2 hours before bed\n\n⏰ Recommended sleep:\n• Adults: 7-9 hours\n• Teens: 8-10 hours\n• School-age: 9-12 hours`,
        `Dealing with insomnia:\n\nTypes of insomnia:\n• Onset: Difficulty falling asleep\n• Maintenance: Waking up and can\'t return to sleep\n• Terminal: Waking too early\n\n🧠 Cognitive Behavioral Therapy for Insomnia (CBT-I) - most effective long-term treatment:\n• Sleep restriction therapy\n• Stimulus control\n• Cognitive restructuring\n• Relaxation training\n\n💊 Sleep medications:\n• Melatonin: 0.5-5mg, 30-60 min before bed\n• Diphenhydramine (Benadryl, ZzzQuil): Short term only\n• Doxylamine (Unisom)\n• Prescription options for chronic cases\n\n⚠️ When to see a sleep specialist:\n• Insomnia >3 months\n• Loud snoring with pauses\n• Restless legs\n• Sleepwalking\n• Daytime sleepiness affecting function\n\n🩺 Medical causes to rule out:\n• Sleep apnea\n• Restless leg syndrome\n• Depression/anxiety\n• Thyroid issues\n• Chronic pain\n• Medications`
      ]
    },
    
    // Exercise & Fitness
    exercise: {
      keywords: ['exercise', 'workout', 'fitness', 'gym', 'running', 'cardio', 'strength training', 'work out'],
      responses: [
        `Exercise recommendations:\n\n📊 WHO Guidelines for adults (18-64):\n• 150-300 min moderate OR 75-150 min vigorous activity per week\n• Muscle-strengthening: 2+ days/week\n• Reduce sedentary time\n\n🏃 Types of exercise:\n\n1️⃣ Cardiovascular (Aerobic)\n• Walking (easiest to start)\n• Running/jogging\n• Swimming\n• Cycling\n• Dancing\n• Benefits: Heart health, weight management, mood\n\n2️⃣ Strength Training\n• Weight lifting\n• Resistance bands\n• Body weight exercises\n• Benefits: Muscle mass, bone density, metabolism\n\n3️⃣ Flexibility\n• Stretching\n• Yoga\n• Pilates\n• Benefits: Range of motion, injury prevention\n\n4️⃣ Balance\n• Tai chi\n• Single-leg exercises\n• Benefits: Fall prevention, especially for older adults\n\n🎯 Getting started:\n• Start low, go slow\n• 10-minute sessions count!\n• Choose activities you enjoy\n• Consistency over intensity\n• Always warm up and cool down`,
        `Exercise safety and progression:\n\n⚠️ Before starting:\n• Get medical clearance if:\n  - Heart disease\n  - Diabetes\n  - Over 50 and sedentary\n  - Chest pain, dizziness\n  - Chronic conditions\n\n🔥 Proper warm-up (5-10 min):\n• Light cardio (walking)\n• Dynamic stretching\n• Gradual intensity increase\n\n❄️ Cool-down (5-10 min):\n• Gradual intensity decrease\n• Static stretching\n• Prevents dizziness and muscle soreness\n\n💪 Strength training basics:\n• 2-3 sets of 8-12 reps\n• Work all major muscle groups\n• Rest 48 hours between same muscle group\n• Progressive overload (gradually increase weight)\n\n🏃 Cardio guidelines:\n• Moderate: Can talk but not sing\n• Vigorous: Can\'t say more than few words\n• Target heart rate: 220 - age = max, aim for 50-85%\n\n🥤 Hydration:\n• Before: 16-20 oz (2-3 hours prior)\n• During: 7-10 oz every 10-20 min\n• After: Replace what you lost\n\n⚠️ Stop if you feel:\n• Chest pain/pressure\n• Severe shortness of breath\n• Dizziness/fainting\n• Nausea`,
        `Beginner exercise plan:\n\nWeek 1-2: Foundation\n• Walk 15-20 min daily\n• Light stretching\n• Focus on consistency\n\nWeek 3-4: Building\n• Walk 30 min daily\n• Add 2 days basic strength\n  - Squats (bodyweight)\n  - Push-ups (modified if needed)\n  - Plank (10-20 seconds)\n  - Lunges\n\nWeek 5-8: Progression\n• Walk 30-45 min\n• Try light jog intervals\n• Strength training 2-3x/week\n• Add flexibility work\n\n🎯 Sample weekly plan:\nMonday: Cardio 30 min\nTuesday: Strength training\nWednesday: Rest or light walk\nThursday: Cardio 30 min\nFriday: Strength training\nSaturday: Active recreation (hiking, sports)\nSunday: Rest and stretching\n\n💡 Tips for success:\n• Schedule workouts like appointments\n• Find an accountability partner\n• Track progress\n• Reward milestones\n• Don\'t skip rest days\n• Listen to your body`
      ]
    },
    
    // Mental Health
    mentalHealth: {
      keywords: ['depression', 'anxiety', 'stress', 'mental health', 'sad', 'worried', 'overwhelmed', 'burnout', 'panic attack', 'therapy', 'counseling'],
      responses: [
        `Managing mental health:\n\n🧠 Understanding mental health:\n• Just as important as physical health\n• 1 in 5 adults experience mental illness\n• Treatment is effective\n• Seeking help is a sign of strength\n\n🌟 Common conditions:\n\n1️⃣ Depression\n• Persistent sadness\n• Loss of interest\n• Sleep/appetite changes\n• Fatigue\n• Difficulty concentrating\n\n2️⃣ Anxiety Disorders\n• Excessive worry\n• Restlessness\n• Rapid heartbeat\n• Difficulty sleeping\n• Panic attacks (for some)\n\n3️⃣ Stress/Burnout\n• Overwhelmed\n• Exhaustion\n• Cynicism\n• Reduced performance\n\n🏠 Self-care strategies:\n• Regular exercise\n• Adequate sleep\n• Healthy diet\n• Limit alcohol and drugs\n• Practice mindfulness\n• Connect with others\n• Set boundaries\n• Take breaks\n\n🆘 When to seek professional help:\n• Symptoms persist >2 weeks\n• Interfere with daily life\n• Thoughts of self-harm\n• Substance use to cope\n\n💚 Resources:\n• National Suicide Prevention Lifeline: 988\n• Crisis Text Line: Text HOME to 741741\n• Psychology Today therapist finder\n• Employee Assistance Programs`,
        `Anxiety management techniques:\n\n🫁 Breathing techniques:\n\n1️⃣ 4-7-8 Breathing\n• Inhale 4 seconds\n• Hold 7 seconds\n• Exhale 8 seconds\n• Repeat 4 times\n\n2️⃣ Box Breathing\n• Inhale 4 counts\n• Hold 4 counts\n• Exhale 4 counts\n• Hold 4 counts\n\n3️⃣ Diaphragmatic Breathing\n• Breathe from belly, not chest\n• Hand on stomach should rise\n• Slow and controlled\n\n🧘 Grounding techniques (5-4-3-2-1):\n• 5 things you see\n• 4 things you can touch\n• 3 things you hear\n• 2 things you smell\n• 1 thing you taste\n\n🧠 Cognitive strategies:\n• Challenge negative thoughts\n• Ask: Is this fact or feeling?\n• Consider worst/best/most likely case\n• Practice self-compassion\n• Use positive affirmations\n\n🧘 Mindfulness and meditation:\n• Present moment awareness\n• Non-judgmental observation\n• Apps: Headspace, Calm, Insight Timer\n• Start with 5 minutes daily\n\n⚡ During a panic attack:\n• Remind yourself it will pass\n• Focus on breathing\n• Ground yourself\n• Use cold water on wrists\n• Call someone supportive`,
        `Depression - recognizing and managing:\n\n📊 Symptoms (need 5+ for 2 weeks):\n• Depressed mood most of the day\n• Loss of interest in activities\n• Significant weight change\n• Sleep disturbances\n• Psychomotor agitation or slowing\n• Fatigue\n• Worthlessness or guilt\n• Difficulty concentrating\n• Thoughts of death or suicide\n\n🩺 Treatment options:\n\n1️⃣ Psychotherapy\n• Cognitive Behavioral Therapy (CBT)\n• Interpersonal Therapy (IPT)\n• Psychodynamic therapy\n• Group therapy\n\n2️⃣ Medications (Antidepressants)\n• SSRIs (Prozac, Zoloft, Lexapro)\n• SNRIs (Cymbalta, Effexor)\n• Take 4-6 weeks to fully work\n• Don\'t stop abruptly\n\n3️⃣ Lifestyle interventions\n• Exercise (especially aerobic)\n• Light therapy (for seasonal)\n• Sleep hygiene\n• Social connection\n• Omega-3 supplements\n• Limit alcohol\n\n4️⃣ Brain stimulation therapies\n• For treatment-resistant cases\n• ECT, TMS, VNS\n\n🆘 Urgent help:\n• If suicidal thoughts: Call 988 or 911\n• Go to emergency room\n• Don\'t be alone\n• Remove means of self-harm\n\n💚 Remember: Depression is treatable. Most people improve with help.`
      ]
    },
    
    // Nutrition & Diet
    nutrition: {
      keywords: ['diet', 'nutrition', 'healthy eating', 'food', 'meal', 'calories', 'protein', 'carbs', 'healthy diet'],
      responses: [
        `Building a healthy diet:\n\n🥗 MyPlate guidelines:\n• Half your plate: Fruits and vegetables\n• Quarter: Whole grains\n• Quarter: Lean protein\n• Plus dairy or fortified alternatives\n\n📊 Daily targets (2,000 calorie diet):\n• Vegetables: 2.5 cups\n• Fruits: 2 cups\n• Grains: 6 ounces (half whole grain)\n• Protein: 5.5 ounces\n• Dairy: 3 cups\n• Oils: 27g\n\n🍎 Key nutrients to focus on:\n\n1️⃣ Fiber (25-35g/day)\n• Whole grains\n• Fruits and vegetables\n• Legumes\n• Aids digestion, heart health\n\n2️⃣ Protein (0.8g/kg body weight)\n• Meat, poultry, fish\n• Eggs, dairy\n• Legumes, tofu\n• Nuts and seeds\n\n3️⃣ Healthy fats\n• Avocados\n• Nuts and nut butters\n• Olive oil\n• Fatty fish\n\n4️⃣ Complex carbs\n• Brown rice, quinoa\n• Oats\n• Sweet potatoes\n• Whole wheat bread\n\n🚫 Limit:\n• Added sugars (<10% calories)\n• Saturated fat (<10% calories)\n• Sodium (<2,300mg)\n• Processed foods`,
        `Popular diets - pros and cons:\n\n1️⃣ Mediterranean Diet\n✅ Strongest evidence for heart health\n• Lots of vegetables, fruits, whole grains\n• Olive oil as main fat\n• Fish, poultry, legumes\n• Moderate wine\n• Limited red meat\n\n2️⃣ DASH Diet\n✅ Proven to lower blood pressure\n• Emphasizes fruits, vegetables, low-fat dairy\n• Whole grains, lean protein\n• Limits sodium, sugar, red meat\n\n3️⃣ Intermittent Fasting\n⚠️ May help weight loss, but not for everyone\n• 16:8 (eat 8 hours, fast 16)\n• 5:2 (normal 5 days, restrict 2)\n• Consult doctor first\n\n4️⃣ Keto Diet\n⚠️ Very low carb, high fat\n• Effective short-term weight loss\n• Difficult to maintain\n• May raise LDL cholesterol\n• Not for: kidney disease, pregnancy, diabetes on insulin\n\n5️⃣ Plant-Based/Vegan\n✅ Good for environment, can be healthy\n• Requires planning for B12, iron, protein\n• Focus on whole foods, not just processed vegan foods\n\n💡 General principles work for most people:\n• Eat whole foods\n• Lots of plants\n• Moderate portions\n• Limit processed foods and added sugars`,
        `Practical meal planning:\n\n📝 Weekly planning steps:\n1. Check calendar for busy nights\n2. Choose 4-5 dinner recipes\n3. Plan breakfasts and lunches\n4. Create shopping list\n5. Prep ingredients in advance\n\n🥣 Balanced meal template:\nProtein (palm-sized) +\nComplex carb (fist-sized) +\nVegetables (2 handfuls) +\nHealthy fat (thumb-sized)\n\n🍽️ Sample day:\nBreakfast: Greek yogurt + berries + granola\nLunch: Grilled chicken salad with olive oil dressing\nSnack: Apple + almond butter\nDinner: Salmon + quinoa + roasted vegetables\n\n💰 Budget-friendly tips:\n• Buy seasonal produce\n• Frozen vegetables are nutritious\n• Beans and lentils are cheap protein\n• Buy whole grains in bulk\n• Plan meals around sales\n\n⏰ Time-saving strategies:\n• Batch cook on weekends\n• Use slow cooker or instant pot\n• Prep vegetables in advance\n• Cook once, eat twice (leftovers)\n• Keep healthy staples stocked`
      ]
    },
    
    // Weight Management
    weight: {
      keywords: ['lose weight', 'weight loss', 'dieting', 'burn fat', 'slim down', 'overweight', 'obesity', 'bmi'],
      responses: [
        `Healthy weight management:\n\n📊 Understanding BMI:\n• Under 18.5: Underweight\n• 18.5-24.9: Normal\n• 25-29.9: Overweight\n• 30+: Obese\n\n⚠️ BMI limitations:\n• Doesn\'t account for muscle mass\n• Different cutoffs for some ethnicities\n• Waist circumference also matters\n  - Men: <40 inches\n  - Women: <35 inches\n\n🔥 Weight loss fundamentals:\nCalories in < Calories out = Weight loss\n• 1 pound = 3,500 calories\n• Safe rate: 1-2 lbs/week\n• Daily deficit: 500-1000 calories\n\n🍽️ Nutrition strategies:\n• Eat protein at every meal (preserves muscle)\n• Fill half plate with vegetables\n• Choose whole grains over refined\n• Limit liquid calories\n• Practice portion control\n• Eat mindfully (slow down)\n\n🏃 Exercise for weight loss:\n• Cardio burns calories during\n• Strength training builds muscle (burns more at rest)\n• Combination is most effective\n• Aim for 300 min/week moderate activity\n\n🧠 Behavioral strategies:\n• Food journaling\n• Identify triggers\n• Plan for challenges\n• Get adequate sleep\n• Manage stress\n• Build support system`,
        `Sustainable weight loss tips:\n\n❌ What NOT to do:\n• Crash diets (under 1,200 calories)\n• Eliminate entire food groups\n• Skip meals (especially breakfast)\n• Rely on willpower alone\n• Set unrealistic goals\n• Compare to others\n\n✅ What TO do:\n• Set SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound)\n• Focus on health, not just weight\n• Celebrate non-scale victories\n• Practice self-compassion\n• Make gradual changes\n• Plan for setbacks\n\n🍽️ Portion control hacks:\n• Use smaller plates\n• Measure portions initially\n• Eat from plates, not packages\n• Restaurant meals = 2 portions\n• Pre-portion snacks\n• Wait 20 minutes before seconds\n\n🧪 Medical options when needed:\n• Prescription weight loss medications\n• Meal replacement programs\n• Behavioral therapy\n• Support groups\n• Bariatric surgery (for BMI 35+ with conditions, or 40+)\n\n⚠️ When to see a doctor:\n• BMI >30\n• Weight-related health conditions\n• Previous failed attempts\n• Suspect underlying condition (thyroid, PCOS)\n• Considering medication or surgery`,
        `Metabolism and weight:\n\n🔬 What affects metabolism:\n• Age (slows 2-3% per decade after 20)\n• Muscle mass (more muscle = higher burn)\n• Genetics\n• Hormones (thyroid, insulin, cortisol)\n• Activity level\n• Sleep quality\n\n💪 Boosting metabolism naturally:\n• Build muscle through strength training\n• Stay active throughout day (NEAT)\n• Eat enough protein (thermic effect)\n• Drink cold water\n• Get adequate sleep\n• Manage stress (cortisol)\n\n🍵 Metabolism myths vs facts:\n\n❌ Myths:\n• Eating small meals boosts metabolism\n• Certain foods have "negative calories"\n• Detoxes cleanse your metabolism\n• Supplements significantly boost metabolism\n\n✅ Facts:\n• Muscle burns more than fat (at rest)\n• Protein has higher thermic effect\n• Sleep deprivation slows metabolism\n• Chronic stress affects hormones\n• Water temporarily increases metabolism\n\n📊 Tracking progress:\n• Weekly weigh-ins (same time, same conditions)\n• Measurements (waist, hips, arms, thighs)\n• Progress photos\n• How clothes fit\n• Energy levels\n• Fitness improvements`
      ]
    },
    
    // Blood Pressure
    bloodPressure: {
      keywords: ['blood pressure', 'hypertension', 'high bp', 'low bp', 'bp reading', 'systolic', 'diastolic'],
      responses: [
        `Understanding blood pressure:\n\n📊 Categories:\n| Category | Systolic | Diastolic |\n|----------|----------|-----------|\n| Normal | <120 | <80 |\n| Elevated | 120-129 | <80 |\n| Stage 1 HTN | 130-139 | 80-89 |\n| Stage 2 HTN | 140+ | 90+ |\n| Crisis | >180 | >120 |\n\n🩺 How to measure correctly:\n• Rest 5 minutes before\n• Sit with back supported\n• Feet flat on floor\n• Arm at heart level\n• Use correct cuff size\n• Don\'t talk during measurement\n• Take 2-3 readings, average them\n• Measure at same time daily\n\n🚨 Hypertensive crisis (Emergency):\n• Reading >180/120\n• With chest pain, shortness of breath, back pain, numbness/weakness, vision changes, difficulty speaking\n→ Call 911\n\n⚡ Immediate lifestyle changes:\n• Reduce sodium (<1,500-2,300mg/day)\n• Regular exercise\n• Maintain healthy weight\n• Limit alcohol\n• Don\'t smoke\n• Manage stress\n• Get good sleep\n\n💊 Medication classes:\n• Thiazide diuretics\n• ACE inhibitors\n• ARBs\n• Calcium channel blockers\n• Beta-blockers\n• Often need 2+ medications`,
        `Lowering blood pressure naturally:\n\n🍽️ DASH Diet - proven to lower BP:\n• Rich in: Fruits, vegetables, whole grains, lean protein, low-fat dairy\n• Limited: Sodium, sweets, red meat, saturated fat\n• Can lower BP 8-14 points\n\n🧂 Sodium reduction strategies:\n• Read labels (<140mg per serving is low sodium)\n• Cook at home more\n• Flavor with herbs/spices instead of salt\n• Rinse canned goods\n• Choose "low sodium" or "no salt added"\n• Avoid processed/fast foods\n\n🥗 Potassium-rich foods (help lower BP):\n• Bananas\n• Sweet potatoes\n• Spinach\n• Avocados\n• Beans\n• Yogurt\n• Salmon\n\n🏃 Exercise benefits:\n• Can lower BP 5-8 mmHg\n• Cardio: 30 min most days\n• Even walking helps\n• Don\'t overdo it initially\n\n🧘 Stress management:\n• Deep breathing (5-10 min daily)\n• Meditation\n• Yoga\n• Biofeedback\n• Music therapy\n\n⚠️ Secondary hypertension causes:\n• Kidney disease\n• Adrenal gland problems\n• Thyroid issues\n• Sleep apnea\n• Medications (NSAIDs, decongestants, birth control)\n• Alcohol abuse\n\n🩺 Regular monitoring:\n• Check at home if diagnosed\n• Bring log to doctor appointments\n• White coat syndrome common`
      ]
    },
    
    // Diabetes
    diabetes: {
      keywords: ['diabetes', 'diabetic', 'blood sugar', 'glucose', 'insulin', 'type 1', 'type 2', 'prediabetes', 'a1c'],
      responses: [
        `Understanding diabetes:\n\n📊 Types:\n\nType 1 (5-10% of cases)\n• Autoimmune - body destroys insulin-producing cells\n• Usually diagnosed in childhood/adolescence\n• Requires insulin for survival\n• Not preventable\n• Cannot be reversed\n\nType 2 (90-95% of cases)\n• Body doesn\'t use insulin well (insulin resistance)\n• Usually develops in adults (increasing in youth)\n• Often preventable/delayed\n• Sometimes reversible with lifestyle changes\n\nPrediabetes\n• Blood sugar higher than normal but not diabetes\n• 88 million American adults have it\n• Progression to type 2 can be prevented\n\n📊 Blood sugar targets:\n• Fasting: 80-130 mg/dL\n• 2 hours after meals: <180 mg/dL\n• A1C: <7% (individualized)\n\n🩺 Diagnosis criteria:\n• Fasting glucose ≥126 mg/dL (confirmed twice)\n• 2-hour OGTT ≥200 mg/dL\n• A1C ≥6.5%\n• Random glucose ≥200 with symptoms\n\n⚠️ Symptoms (often develop slowly in Type 2):\n• Increased thirst and urination\n• Increased hunger\n• Weight loss (Type 1) or gain (Type 2)\n• Fatigue\n• Blurred vision\n• Slow-healing sores\n• Frequent infections`,
        `Managing diabetes:\n\n🔍 Daily management:\n• Blood glucose monitoring (frequency individualized)\n• Medication adherence\n• Carbohydrate counting/meal planning\n• Regular physical activity\n• Foot care\n• Stress management\n\n🍽️ Nutritional strategies:\n• Carbohydrate counting\n• Glycemic index awareness\n• Consistent meal timing\n• Plate method:\n  - Half non-starchy vegetables\n  - Quarter lean protein\n  - Quarter starch/grain\n• Limit sugary drinks\n• Increase fiber\n\n🏃 Exercise guidelines:\n• 150 min/week moderate activity\n• Don\'t skip if glucose >300 or ketones present\n• Check glucose before/after\n• Carry fast-acting carbs\n• Stay hydrated\n\n💊 Medication options:\n\nType 1: Always insulin\n• Multiple daily injections or pump\n• Continuous glucose monitors (CGM)\n\nType 2: Multiple options\n• Metformin (first-line)\n• Sulfonylureas\n• DPP-4 inhibitors\n• GLP-1 receptor agonists\n• SGLT2 inhibitors\n• Insulin (if needed)\n\n⚠️ Complications prevention:\n• Annual eye exams\n• Kidney function tests\n• Foot exams\n• Cholesterol checks\n• Blood pressure control\n• Vaccinations (flu, pneumonia)`,
        `Diabetes complications and prevention:\n\n⚠️ Acute complications:\n\nHypoglycemia (low blood sugar <70)\n• Shaking, sweating, fast heartbeat\n• Hunger, dizziness, irritability\n• Treatment: 15g fast-acting carbs\n• Recheck in 15 min\n\nHyperglycemia (high blood sugar >180)\n• Increased thirst, frequent urination\n• Fatigue, blurred vision\n• DKA (Type 1) or HHS (Type 2) - emergencies\n\n📊 Long-term complications:\n\nCardiovascular\n• 2-4x higher heart disease risk\n• Stroke risk increased\n• Prevention: BP control, statins, aspirin (if indicated)\n\nNeuropathy (nerve damage)\n• Tingling, numbness, pain (especially feet)\n• Can lead to amputation\n• Prevention: Glucose control, foot care\n\nNephropathy (kidney disease)\n• Leading cause of kidney failure\n• Prevention: BP control, ACE inhibitors/ARBs\n\nRetinopathy (eye disease)\n• Leading cause of blindness\n• Prevention: Annual eye exams, glucose control\n\n🦶 Daily foot care:\n• Inspect feet daily\n• Wash and dry thoroughly\n• Moisturize (not between toes)\n• Trim nails carefully\n• Never walk barefoot\n• Properly fitting shoes\n• Report any cuts, blisters, changes immediately`,
        `Prediabetes - preventing Type 2 diabetes:\n\n📊 Risk factors:\n• Overweight (BMI >25)\n• Age 45+\n• Family history\n• History of gestational diabetes\n• PCOS\n• Certain ethnicities (African American, Hispanic, Native American, Asian American, Pacific Islander)\n• Physical inactivity\n• Sleep apnea\n\n✅ Lifestyle intervention (can reduce risk 58%):\n• Weight loss: 5-7% of body weight\n• Exercise: 150 min/week moderate activity\n• Healthy diet: Mediterranean or DASH\n\n🍽️ Dietary recommendations:\n• Reduce portion sizes\n• Choose whole grains\n• Increase vegetables\n• Limit sugary drinks and desserts\n• Moderate carbohydrate intake\n\n💊 Metformin:\n• Consider for:\n  - Age <60\n  - BMI >35\n  - History of gestational diabetes\n• Can reduce risk 31%\n\n📅 Monitoring:\n• Check A1C every 6-12 months\n• Many people don\'t know they have prediabetes\n• 70% will develop diabetes without intervention\n\n🎯 The good news: Prediabetes is reversible with lifestyle changes!`
      ]
    },
    
    // Heart Health
    heart: {
      keywords: ['heart', 'cardiovascular', 'cholesterol', 'heart disease', 'heart attack', 'stroke', 'chest pain', 'cardiac'],
      responses: [
        `Heart disease prevention:\n\n📊 Heart disease is the leading cause of death worldwide, but largely preventable!\n\n🚨 Heart attack warning signs:\n• Chest pain/pressure (may radiate to arm, jaw, back)\n• Shortness of breath\n• Cold sweats\n• Nausea\n• Lightheadedness\n• Women may have atypical symptoms (fatigue, indigestion, back pain)\n→ Call 911 immediately\n\n⚡ Prevention strategies:\n\n1️⃣ Know your numbers:\n• Blood pressure: <120/80\n• Total cholesterol: <200 mg/dL\n• LDL (bad): <100 mg/dL (<70 if high risk)\n• HDL (good): >60 mg/dL\n• Triglycerides: <150 mg/dL\n• Blood sugar: Normal range\n• BMI: 18.5-24.9\n\n2️⃣ Diet (Mediterranean-style)\n• Vegetables, fruits, whole grains\n• Fish (especially fatty fish 2x/week)\n• Nuts, olive oil, avocados\n• Limit: Red meat, processed foods, added sugars, sodium\n\n3️⃣ Exercise\n• 150 min/week moderate OR 75 min vigorous\n• Plus strength training 2x/week\n\n4️⃣ Don\'t smoke\n• Greatest single risk factor you can change\n• Benefits start within minutes of quitting\n\n5️⃣ Manage stress\n• Chronic stress damages arteries\n\n6️⃣ Sleep well\n• 7-9 hours\n• Sleep apnea increases risk`,
        `Understanding cholesterol:\n\n📊 What cholesterol does:\n• Builds cell membranes\n• Makes hormones\n• Produces vitamin D\n• Creates bile acids for digestion\n\n📊 Lipid panel breakdown:\n\nTotal Cholesterol\n• Desirable: <200 mg/dL\n• Borderline: 200-239\n• High: >240\n\nLDL (Low-Density Lipoprotein) - "Bad"\n• Optimal: <100\n• Near optimal: 100-129\n• Borderline high: 130-159\n• High: 160-189\n• Very high: >190\n• For high risk: Goal <70\n\nHDL (High-Density Lipoprotein) - "Good"\n• Protective: >60\n• Acceptable: 40-59 (men), 50-59 (women)\n• Low: <40 (men), <50 (women)\n\nTriglycerides\n• Normal: <150\n• Borderline: 150-199\n• High: 200-499\n• Very high: >500\n\n🍽️ Diet to improve cholesterol:\n• Reduce saturated fat (red meat, full-fat dairy)\n• Eliminate trans fats (processed foods)\n• Increase soluble fiber (oats, beans, apples)\n• Add plant sterols (nuts, seeds)\n• Eat fatty fish (salmon, mackerel)\n• Use olive oil\n• Limit refined carbs and sugars\n\n💊 Medications:\n• Statins (first-line for most)\n• Ezetimibe\n• PCSK9 inhibitors\n• Fibrates (for high triglycerides)\n• Niacin\n\n⚠️ Familial hypercholesterolemia:\n• Genetic condition\n• Very high LDL from birth\n• Requires aggressive treatment`,
        `Stroke - know the signs (FAST):\n\n🚨 F.A.S.T.:\n\nF - Face drooping\n• Ask person to smile\n• Is one side drooping?\n\nA - Arm weakness\n• Ask person to raise both arms\n• Does one drift downward?\n\nS - Speech difficulty\n• Ask person to repeat simple phrase\n• Is speech slurred or strange?\n\nT - Time to call 911\n• Every minute counts\n• Note when symptoms started\n• Possible treatments time-limited\n\n🩺 Types of stroke:\n\nIschemic (87%) - blocked artery\n• Clot-busting medication (tPA) within 4.5 hours\n• Mechanical thrombectomy (clot removal) up to 24 hours for some\n\nHemorrhagic (13%) - bleeding\n• Burst blood vessel\n• High blood pressure major cause\n• Surgery sometimes needed\n\nTIA (Transient Ischemic Attack)\n• "Mini stroke"\n• Temporary symptoms\n• Warning sign - high stroke risk\n• Needs immediate evaluation\n\n⚡ Risk factors (many modifiable):\n• High blood pressure (leading cause)\n• Smoking\n• Diabetes\n• High cholesterol\n• Obesity\n• Physical inactivity\n• Atrial fibrillation\n• Previous stroke/TIA\n• Family history\n• Age (risk doubles each decade after 55)\n• Race (African Americans at higher risk)\n\n🛡️ Prevention:\n• Control blood pressure\n• Don\'t smoke\n• Manage diabetes\n• Treat atrial fibrillation\n• Lower cholesterol\n• Exercise regularly\n• Maintain healthy weight\n• Limit alcohol\n• Manage sleep apnea`
      ]
    },
    
    // First Aid
    firstAid: {
      keywords: ['first aid', 'emergency', 'bleeding', 'burn', 'cut', 'wound', 'choking', 'cpr', 'heimlich'],
      responses: [
        `Basic first aid for common injuries:\n\n🔥 Burns:\n\nFirst-degree (superficial)\n• Red, painful, no blisters\n• Cool water 10-15 min\n• Aloe vera or moisturizer\n• Pain relievers\n\nSecond-degree (partial thickness)\n• Blisters, very painful\n• Cool water 10-15 min\n• Don\'t pop blisters\n• Loose sterile bandage\n• Seek medical care if large or on face/hands/genitals\n\nThird-degree (full thickness)\n• White/charred, may not hurt (nerve damage)\n• Call 911\n• Don\'t immerse in water\n• Cover with clean, dry cloth\n• Elevate above heart if possible\n\n⚠️ Chemical burns:\n• Remove chemical source\n• Brush off dry chemicals\n• Rinse with running water 20+ min\n• Remove contaminated clothing\n• Call 911\n\n🩸 Cuts and bleeding:\n\nMinor cuts:\n• Apply direct pressure\n• Clean with soap and water\n• Apply antibiotic ointment\n• Cover with bandage\n
Severe bleeding:\n• Call 911\n• Apply firm direct pressure\n• Don\'t remove embedded objects\n• Use tourniquet only if trained (life-threatening bleeding)\n• Keep person warm\n\n🦴 Fractures and sprains:\n\nRICE method for sprains:\n• R - Rest (avoid weight bearing)\n• I - Ice (15-20 min every 2-3 hours)\n• C - Compression (elastic bandage)\n• E - Elevation (above heart)\n\nPossible fracture signs:\n• Deformity\n• Can\'t bear weight\n• Bone visible\n• Severe pain\n→ Immobilize and seek medical care`,
        `Choking and CPR basics:\n\n😮 Choking (Adult/Child over 1):\n\nSigns:\n• Can\'t talk or cough\n• Clutching throat\n• Face turning blue\n• High-pitched sounds\n
Heimlich Maneuver:\n1. Stand behind person\n2. Wrap arms around waist\n3. Make fist just above navel\n4. Grasp fist with other hand\n5. Quick upward thrusts\n6. Continue until object expelled or person becomes unconscious\n\nIf person becomes unconscious:\n1. Call 911\n2. Begin CPR\n\n👶 Infant choking (under 1):\n1. Sit with infant face-down on forearm\n2. Support head and neck\n3. Give 5 back blows between shoulder blades\n4. Turn face-up, give 5 chest thrusts\n5. Repeat until object dislodged or infant becomes unconscious\n\n❤️ CPR (Adult) - Hands-Only:\n1. Call 911 or have someone call\n2. Push hard and fast in center of chest\n3. Rate: 100-120 beats/min (Stayin\' Alive song tempo)\n4. Depth: At least 2 inches\n5. Continue until help arrives or person recovers\n\n❤️ CPR with breaths:\n• 30 chest compressions\n• 2 rescue breaths\n• Continue cycle\n
⚡ AED (Automated External Defibrillator):\n• Turn on and follow voice prompts\n• Attach pads as shown\n• Ensure no one touching person during analysis/shock\n• Continue CPR between shocks\n\n📝 Remember: Doing something is better than nothing. Good Samaritan laws protect those who provide emergency aid.`
      ]
    },
    
    // Pregnancy
    pregnancy: {
      keywords: ['pregnancy', 'pregnant', 'expecting', 'prenatal', 'morning sickness', 'prenatal vitamins'],
      responses: [
        `Pregnancy health basics:\n\n📊 First trimester (Weeks 1-12):\n• Confirm pregnancy with test\n• Schedule first prenatal visit (8-10 weeks)\n• Start prenatal vitamins (folic acid 400-800 mcg)\n• Common symptoms: Fatigue, nausea, breast tenderness, frequent urination\n• Avoid: Alcohol, smoking, certain medications, high-mercury fish\n\n📊 Second trimester (Weeks 13-27):\n• Usually feel better\n• Baby\'s gender often visible on ultrasound (18-20 weeks)\n• Start feeling baby move (18-22 weeks for first pregnancy)\n• Weight gain: 1 pound/week\n• Continue regular prenatal care\n\n📊 Third trimester (Weeks 28-40):\n• Baby grows rapidly\n• More frequent doctor visits\n• Prepare for birth\n• Watch for signs of labor\n• Continue kick counts\n\n💊 Prenatal vitamins should contain:\n• Folic acid: 400-800 mcg\n• Iron: 27 mg\n• Calcium: 1,000 mg\n• Vitamin D: 600 IU\n• DHA (omega-3)\n\n🍽️ Nutrition during pregnancy:\n• Extra 340 calories/day (2nd trimester)\n• Extra 450 calories/day (3rd trimester)\n• Protein: 71g/day\n• Calcium: 1,000mg/day\n• Iron: 27mg/day\n• Avoid: Raw/undercooked meat, unpasteurized dairy, high-mercury fish\n• Limit caffeine to 200mg/day\n\n🚫 Foods to avoid:\n• Raw/undercooked meat, eggs, seafood\n• Unpasteurized dairy and juices\n• Deli meats (unless heated)\n• High-mercury fish (shark, swordfish, king mackerel, tilefish)\n• Alcohol (no safe amount)\n• Excess caffeine\n\n⚠️ Warning signs - call doctor immediately:\n• Vaginal bleeding\n• Severe abdominal pain\n• Severe headache\n• Vision changes\n• Severe vomiting\n• Fluid leaking\n• Decreased fetal movement\n• Regular contractions before 37 weeks`,
        `Common pregnancy symptoms and management:\n\n🤢 Morning sickness (affects 70%):\n• Usually weeks 6-12\n• Can occur any time of day\n• Small, frequent meals\n• Ginger (tea, chews, capsules)\n• Vitamin B6\n• Avoid triggers\n• Prescription options if severe (Diclegis, Zofran)\n\n😴 Fatigue:\n• Very common, especially first trimester\n• Rest when possible\n• Moderate exercise can help\n• Ensure iron levels adequate\n\n🚽 Frequent urination:\n• Worsens in 3rd trimester\n• Stay hydrated despite inconvenience\n• Limit fluids before bedtime\n• Kegel exercises\n\n🍔 Food cravings/aversions:\n• Normal and usually harmless\n• Try to maintain balanced diet\n• Non-food cravings (pica) - tell doctor\n\n🦶 Swelling (edema):\n• Common in feet/ankles\n• Elevate feet\n• Avoid standing long periods\n• Compression stockings\n• Reduce sodium\n• Call doctor if sudden or with headache/vision changes (preeclampsia sign)\n\n😓 Back pain:\n• Common due to weight and posture changes\n• Exercise (swimming, walking)\n• Proper posture\n• Supportive shoes\n• Pregnancy support belt\n• Sleep on side with pillow between knees\n• Acupuncture, chiropractic care\n\n🧠 Mood changes:\n• Hormonal fluctuations normal\n• Talk to partner/friends\n• Counseling if needed\n• Support groups\n• Watch for signs of depression/anxiety\n
💪 Exercise during pregnancy:\n• Generally safe and beneficial\n• 150 min/week moderate activity\n• Walking, swimming, prenatal yoga\n• Avoid: Contact sports, high fall risk activities, hot yoga/pilates, scuba\n• Stop if: Dizziness, chest pain, vaginal bleeding, contractions, fluid leaking\n\n🛡️ Immunizations:\n• Flu shot (inactivated) - recommended\n• Tdap (tetanus, diphtheria, pertussis) - 27-36 weeks\n• COVID-19 vaccine - recommended\n• Avoid: Live vaccines (MMR, varicella)`
      ]
    },
    
    // Women's Health
    womenHealth: {
      keywords: ['period', 'menstruation', 'menstrual', 'pms', 'cramps', 'pcos', 'menopause', 'hot flash', 'breast health', 'pap smear'],
      responses: [
        `Women\'s health overview:\n\n🩸 Menstrual cycle basics:\n• Average cycle: 28 days (21-35 is normal)\n• Period: 3-7 days\n• Age at first period: 12-13 average\n• Menopause: Average age 51\n\n🩸 Common menstrual issues:\n\nDysmenorrhea (Painful periods):\n• Primary: Normal prostaglandin activity\n• Secondary: Underlying condition (endometriosis, fibroids)\n• Treatment: NSAIDs, heat, exercise, hormonal birth control\n\nPMS/PMDD:\n• PMS: Physical/emotional symptoms before period\n• PMDD: Severe form affecting daily life\n• Treatment: Lifestyle changes, SSRIs, hormonal treatments\n\nIrregular periods:\n• Causes: Stress, weight changes, PCOS, thyroid, perimenopause\n• See doctor if: <21 days or >35 days apart, very heavy, very painful\n\n🦋 PCOS (Polycystic Ovary Syndrome):\n• 1 in 10 women of childbearing age\n• Symptoms: Irregular periods, excess hair, acne, weight gain, fertility issues\n• Health risks: Diabetes, heart disease, endometrial cancer\n• Management: Weight loss, hormonal birth control, metformin, fertility treatments\n\n🌡️ Perimenopause/Menopause:\n\nPerimenopause (4-8 years before menopause):\n• Irregular periods\n• Hot flashes\n• Sleep problems\n• Mood changes\n\nMenopause (12 months without period):\n• Average age: 51\n• Symptoms: Hot flashes, night sweats, vaginal dryness, mood changes, sleep issues\n\nTreatment options:\n• Hormone therapy (if <60 and within 10 years of menopause)\n• Non-hormonal: SSRIs, gabapentin, clonidine\n• Vaginal estrogen for local symptoms\n• Lifestyle: Cooling techniques, layered clothing, avoid triggers\n\n🩺 Screening recommendations:\n• Cervical cancer (Pap/HPV): 21-65 every 3-5 years\n• Breast cancer (mammogram): 40+ every 1-2 years\n• Bone density: 65+ (earlier if risk factors)\n• STI screening: Sexually active women\n• HPV vaccine: Through age 26 (catch-up to 45)`
      ]
    },
    
    // Men's Health
    menHealth: {
      keywords: ['prostate', 'testosterone', 'erectile dysfunction', 'ed', 'male health', 'psa', 'prostate exam'],
      responses: [
        `Men\'s health overview:\n\n🩺 Screening recommendations:\n\nBlood Pressure:\n• 18+: Regular checks\n• Goal: <120/80\n\nCholesterol:\n• 20+: Every 4-6 years\n• Earlier/more often if risk factors\n\nDiabetes:\n• 35-70 with overweight/obesity: Screen every 3 years\n• Earlier if risk factors\n\nProstate Cancer:\n• PSA testing: Individual decision at 50-69 (discuss with doctor)\n• Higher risk (African American, family history): Discuss at 45\n\nColorectal Cancer:\n• 45-75: Regular screening\n• Options: Colonoscopy (every 10 years), FIT (yearly), others\n\nLung Cancer:\n• 50-80 with 20+ pack-year smoking history: Annual low-dose CT\n• Currently smoke or quit within 15 years\n\nAbdominal Aortic Aneurysm:\n• Men 65-75 who ever smoked: One-time ultrasound\n\n🦠 Testosterone:\n• Gradual decline after age 30 (1% per year)\n• Low T symptoms: Low energy, decreased libido, erectile dysfunction, decreased muscle mass, mood changes\n• Diagnosis: Blood test (morning, when levels highest)\n• Treatment: Only if truly low AND symptomatic - risks include heart issues, clots\n\n💊 Erectile Dysfunction (ED):\n• Affects 30 million men in US\n• Causes: Vascular disease, diabetes, medications, stress, low testosterone\n\nTreatment options:\n• PDE5 inhibitors (Viagra, Cialis, Levitra)\n• Testosterone therapy (if low)\n• Vacuum erection devices\n• Penile injections\n• Penile implants\n• Counseling for psychological causes\n\nLifestyle improvements:\n• Exercise\n• Healthy diet\n• Quit smoking\n• Limit alcohol\n• Manage stress\n• Adequate sleep`,
        `Prostate health:\n\n📊 Prostate basics:\n• Walnut-sized gland below bladder\n• Produces seminal fluid\n• Grows with age (BPH - benign prostatic hyperplasia)\n\n📊 BPH (Enlarged Prostate):\n• Affects 50% of men by age 60\n• Symptoms: Weak urine stream, frequency, urgency, nighttime urination, incomplete emptying\n\nTreatment:\n• Watchful waiting (if mild)\n• Medications: Alpha-blockers, 5-alpha reductase inhibitors\n• Minimally invasive procedures\n• Surgery (if severe)\n\n📊 Prostate Cancer:\n• Most common cancer in men (after skin cancer)\n• 2nd leading cause of cancer death in men\n• Slow-growing in most cases\n\nRisk factors:\n• Age (risk increases after 50)\n• Race (African American highest risk)\n• Family history\n• Genetic mutations\n\n🩺 PSA Testing Controversy:\nPros:\n• Can detect cancer early\n• May find aggressive cancer\n
Cons:\n• Many prostate cancers are slow-growing and don\'t need treatment\n• False positives lead to unnecessary biopsies\n• Treatment side effects (incontinence, ED) can be significant\n
Current guidelines:\n• Shared decision-making between 55-69\n• Not recommended for >70 or <10 year life expectancy\n• High-risk men: Discuss at 45-50\n\nTreatment options if cancer found:\n• Active surveillance (for low-risk)\n• Surgery\n• Radiation\n• Hormone therapy\n• Chemotherapy (advanced)`
      ]
    },
    
    // Hydration
    hydration: {
      keywords: ['water', 'hydration', 'dehydration', 'drink water', 'fluids', 'electrolytes'],
      responses: [
        `Staying properly hydrated:\n\n💧 Why hydration matters:\n• Regulates body temperature\n• Lubricates joints\n• Protects tissues\n• Eliminates waste\n• Transports nutrients\n• Supports cognitive function\n• Aids digestion\n\n📊 Daily water needs:\n• General recommendation: 8 glasses (64 oz)\n• Men: ~3.7 liters (125 oz) total from all sources\n• Women: ~2.7 liters (91 oz) total from all sources\n• 20% comes from food\n
Factors increasing needs:\n• Exercise\n• Hot/humid weather\n• High altitude\n• Pregnancy/breastfeeding\n• Illness (fever, vomiting, diarrhea)\n• Larger body size\n\n🚰 Signs you need more water:\n• Thirst (already slightly dehydrated)\n• Dark yellow urine\n• Dry mouth\n• Fatigue\n• Headache\n• Dizziness\n• Decreased urination\n\n🥤 Best hydration sources:\n• Plain water (best choice)\n• Sparkling water\n• Infused water (fruit, cucumber, mint)\n• Herbal tea\n• Milk\n• Broths\n• Fruits and vegetables (watermelon, cucumber, lettuce, strawberries)\n\n🚫 Limit:\n• Caffeinated beverages (diuretic effect, though body adapts)\n• Alcohol (definitely dehydrating)\n• Sugary drinks\n• Sports drinks (only needed for intense exercise >1 hour)\n\n💡 Tips to drink more:\n• Carry water bottle\n• Set reminders\n• Drink before meals\n• Flavor water naturally\n• Eat water-rich foods\n• Use app to track`,
        `Electrolytes and when you need them:\n\n🔬 What are electrolytes?\n• Minerals with electric charge\n• Sodium, potassium, chloride, calcium, magnesium, phosphate, bicarbonate\n\nFunctions:\n• Balance water in body\n• Balance pH (acid/base)\n• Move nutrients into cells\n• Move waste out of cells\n• Support nerve and muscle function\n• Support heart rhythm\n\n🏃 When you need electrolyte replacement:\n\n✅ Yes, replace:\n• Exercise >1 hour, especially intense or in heat\n• Heavy sweating\n• Vomiting or diarrhea\n• High fever\n• Working in heat\n
❌ Not necessary:\n• Normal daily activities\n• Light exercise <1 hour\n• Sedentary lifestyle\n• Regular diet provides adequate electrolytes\n\n🥤 Best options:\n• Commercial sports drinks (Gatorade, Powerade) - for intense exercise\n• Coconut water - natural electrolytes, less sugar\n• Homemade: Water + pinch salt + squeeze citrus + honey\n• Oral rehydration solutions - for illness-related dehydration\n\n📊 Warning signs of electrolyte imbalance:\n• Irregular heartbeat\n• Confusion\n• Muscle cramps/spasms\n• Numbness/tingling\n• Severe weakness\n• Seizures (severe cases)\n\n⚠️ Hyponatremia (low sodium) - from drinking too much plain water during endurance exercise:\n• Headache\n• Nausea\n• Confusion\n• Seizures\n• Can be life-threatening\n• Use sports drinks for long-duration exercise`,
        `Recognizing and treating dehydration:\n\n📊 Levels of dehydration:\n\nMild (1-2% body weight loss):\n• Thirst\n• Dark yellow urine\n• Slight fatigue\n\nModerate (3-5% loss):\n• Very dry mouth\n• Sunken eyes\n• Decreased urination\n• Dizziness\n• Headache\n• Dry skin\n• Constipation\n\nSevere (>5% loss) - Medical Emergency:\n• Rapid heartbeat\n• Rapid breathing\n• Very little/no urination\n• Sunken fontanelle (infants)\n• Fever\n• Confusion\n• Unconsciousness\n\n🏠 Home treatment for mild-moderate:\n• Sip water or oral rehydration solution frequently\n• Small amounts every few minutes if vomiting\n• Avoid: Alcohol, caffeine, sugary drinks, dairy\n• Rest in cool place\n• Cool compresses\n\n🩺 Medical treatment for severe:\n• IV fluids\n• Electrolyte monitoring\n• Treatment of underlying cause\n
⚠️ Who\'s at higher risk:\n• Infants and young children\n• Elderly\n• People with chronic illnesses\n• Athletes\n• People at high altitude\n• People in hot climates\n
💡 Prevention:\n• Drink before you feel thirsty\n• Monitor urine color (pale yellow is goal)\n• Increase intake during illness, exercise, heat\n• Check on elderly during heat waves\n• Never leave children or pets in cars`
      ]
    },
    
    // Emergency
    emergency: {
      keywords: ['emergency', 'call 911', '911', 'urgent care', 'er', 'emergency room', 'poison control'],
      responses: [
        `When to call 911 vs go to urgent care:\n\n🚨 Call 911 immediately for:\n\nLife-threatening emergencies:\n• Difficulty breathing/shortness of breath\n• Chest pain or pressure\n• Signs of stroke (FAST)\n• Severe bleeding that won\'t stop\n• Severe burns\n• Head injury with confusion or loss of consciousness\n• Seizure (if first one or lasting >5 min)\n• Severe allergic reaction (anaphylaxis)\n• Overdose/poisoning\n• Suicidal thoughts or attempts\n• Unconsciousness\n• Severe abdominal pain with rigid abdomen\n• High fever with stiff neck\n• Electrical shock\n• Severe hypothermia or heat stroke\n\n🏥 Go to ER (can drive if stable):\n• Broken bones (especially if bone visible or severe deformity)\n• Deep cuts requiring stitches\n• Eye injuries\n• High fever in infants\n• Severe dehydration\n• Persistent vomiting\n• Severe asthma attack\n• Sudden severe pain\n• Coughing/vomiting blood\n
⚕️ Go to Urgent Care for:\n• Minor cuts needing stitches\n• Minor burns\n• Sprains and strains\n• Minor broken bones (fingers, toes)\n• Ear infections\n• Sore throat\n• Urinary tract infections\n• Rashes without fever\n• Minor asthma attacks\n• Fever without other serious symptoms\n• Minor animal bites\n• Small foreign objects in eye/ear/nose\n
💡 Tips:\n• If unsure, call your doctor or nurse line\n• Poison Control: 1-800-222-1222 (24/7)\n• Many insurance plans have nurse hotlines\n• Urgent care usually faster and cheaper than ER for appropriate conditions\n• Bring medication list and insurance card\n• For children, pediatric ER is best if available`,
        `Poison prevention and response:\n\n☠️ Common poisonings:\n• Medications (especially children getting into them)\n• Household cleaners\n• Personal care products\n• Pesticides\n• Plants\n• Carbon monoxide\n• Lead (older homes)\n• Alcohol\n• Illicit drugs\n\n🛡️ Prevention:\n• Store medications locked up, out of reach\n• Keep in original containers\n• Use child-resistant caps\n• Never call medicine "candy"\n• Store cleaning products separately from food\n• Read labels before using products\n• Install carbon monoxide detectors\n• Test for lead in older homes\n\n⚠️ If poisoning occurs:\n\n1. Remain calm\n2. Call Poison Control: 1-800-222-1222 (24/7, free, confidential)\n3. Have ready:\n   - Age and weight of person\n   - Product/substance involved\n   - Amount taken\n   - Time it happened\n   - Current symptoms\n\n❌ Do NOT:\n• Try to induce vomiting (unless specifically told to by Poison Control)\n• Give anything by mouth unless instructed\n• Wait for symptoms to appear\n• Try to "neutralize" poison with other substances\n
⚡ If person is:\n• Unconscious: Call 911\n• Having seizures: Call 911\n• Having trouble breathing: Call 911\n\n🩺 Carbon monoxide poisoning:\n• Symptoms: Headache, dizziness, nausea, confusion, chest pain\n• Everyone in building often affected\n• Get fresh air immediately\n• Call 911\n• Get medical evaluation even if feeling better`
      ]
    },
    
    // Aging/Elderly
    aging: {
      keywords: ['elderly', 'aging', 'senior health', 'older adult', 'aging well', 'memory loss', 'dementia', 'alzheimer'],
      responses: [
        `Healthy aging strategies:\n\n🧠 Cognitive health:\n• Stay mentally active (reading, puzzles, learning)\n• Social engagement\n• Physical exercise\n• Quality sleep\n• Manage cardiovascular risk factors\n• Mediterranean diet\n• Limit alcohol\n\n🏃 Physical health:\n• Regular exercise (even walking helps)\n• Strength training (prevent sarcopenia - muscle loss)\n• Balance exercises (prevent falls)\n• Flexibility work\n• Aim for 150 min/week moderate activity\n\n🩺 Recommended screenings 65+:\n• Annual wellness visit\n• Blood pressure: Annually\n• Cholesterol: Every 1-2 years\n• Diabetes: Annually if risk factors\n• Colorectal cancer: To age 75, then individualize\n• Breast cancer (women): Mammogram every 1-2 years to 74+\n• Cervical cancer (women): Stop at 65 if prior adequate screening\n• Prostate cancer (men): Individualize\n• Bone density (women): At least once after 65\n• Abdominal aortic aneurysm (men who smoked): Once\n• Hearing and vision: Regularly\n• Depression screening: Annually\n\n🦴 Fall prevention:\n• Exercise (balance, strength)\n• Vision checks\n• Review medications (some cause dizziness)\n• Home safety modifications\n  - Remove tripping hazards\n  - Install grab bars\n  - Improve lighting\n  - Non-slip mats\n  - Handrails on stairs\n• Proper footwear\n\n💊 Medication management:\n• Regular medication reviews\n• Pill organizers\n• Be aware of interactions\n• Don\'t save old medications\n• Keep updated list`,
        `Understanding dementia and memory loss:\n\n📊 Normal aging vs. concerning:\n\nNormal:\n• Occasionally forgetting names or appointments\n• Sometimes struggling to find words\n• Occasionally misplacing things\n• Making occasional bad decisions\n\nConcerning (see doctor):\n• Memory loss disrupting daily life\n• Difficulty completing familiar tasks\n• Confusion with time or place\n• Trouble understanding visual images/spatial relationships\n• New problems with words (speaking or writing)\n• Misplacing things and unable to retrace steps\n• Decreased judgment\n• Withdrawal from work or social activities\n• Changes in mood or personality\n\n📊 Types of dementia:\n\nAlzheimer\'s Disease (60-80%)\n• Gradual memory loss\n• Difficulty with language, problem-solving\n• Confusion about time/place\n• Poor judgment\n• Personality changes\n\nVascular Dementia\n• From strokes or blood vessel disease\n• May occur with Alzheimer\'s\n• Stepwise decline\n\nLewy Body Dementia\n• Parkinson-like movement issues\n• Visual hallucinations\n• Fluctuating attention\n\nFrontotemporal Dementia\n• Behavior and language changes\n• Usually younger onset\n\n💊 Risk reduction:\n• Cardiovascular health (what\'s good for heart is good for brain)\n• Physical exercise\n• Cognitive engagement\n• Social activity\n• Healthy diet\n• Quality sleep\n• Manage diabetes, hypertension, cholesterol\n• Don\'t smoke\n• Limit alcohol\n\n🩺 Diagnosis:\n• No single test\n• Medical history, physical exam, neurological exam\n• Cognitive testing\n• Brain imaging (CT/MRI)\n• Blood tests to rule out other causes\n• May refer to specialist (neurologist, geriatrician)\n\n💊 Treatment:\n• No cure currently\n• Medications may slow progression\n• Management of symptoms\n• Support for caregivers crucial`
      ]
    },
    
    // Smoking
    smoking: {
      keywords: ['smoking', 'quit smoking', 'cigarette', 'nicotine', 'tobacco', 'vaping', 'e-cigarette', 'vape'],
      responses: [
        `Quitting smoking - the best thing you can do for your health:\n\n🎁 Benefits of quitting:\n\nImmediate (20 minutes - 24 hours):\n• Heart rate and blood pressure drop\n• Carbon monoxide levels normalize\n• Circulation improves\n• Risk of heart attack begins to drop\n\nShort-term (2 weeks - 9 months):\n• Lung function increases\n• Coughing and shortness of breath decrease\n• Cilia (lung cleaning) regrow\n• Immune system improves\n• Energy increases\n\nLong-term (1 year+):\n• Heart disease risk cut in half\n• Stroke risk drops to non-smoker in 2-5 years\n• Lung cancer risk drops by half in 10 years\n• Mouth/throat cancer risk halved in 5 years\n• At 15 years: Heart disease risk same as non-smoker\n\n💊 Quit methods:\n\nCold Turkey:\n• Works for some (about 5-7%)\n• No cost\n• Requires strong motivation\n\nNicotine Replacement Therapy (NRT):\n• Patch (steady nicotine, daily)\n• Gum (on-demand, for cravings)\n• Lozenges (on-demand)\n• Inhaler/nasal spray (prescription)\n• Combination therapy most effective (patch + gum/lozenge)\n• Doubles quit rates\n\nMedications:\n• Bupropion (Zyban) - antidepressant, reduces cravings\n• Varenicline (Chantix) - blocks nicotine receptors, most effective\n\nCounseling/Support:\n• Individual, group, phone, text, web\n• Doubles quit rates\n• 1-800-QUIT-NOW free helpline\n• Smokefree.gov resources\n\n💡 Best approach: Medication + counseling\n\n🚫 E-cigarettes/vaping:\n• Not FDA-approved quit aids\n• Still contain nicotine (addictive)\n• Other harmful chemicals present\n• Lung injury (EVALI) documented\n• If switching completely from cigarettes, less harmful but not harmless\n• Dual use (both) not better than cigarettes alone`,
        `Managing nicotine withdrawal and cravings:\n\n📊 Common withdrawal symptoms:\n• Cravings (most intense first week)\n• Irritability, anxiety, depression\n• Difficulty concentrating\n• Increased appetite, weight gain\n• Insomnia\n• Fatigue\n• Headaches\n• Cough (lungs clearing out)\n• Constipation\n• Duration: Most symptoms peak at 1 week, resolve in 2-4 weeks\n\n💡 Strategies for managing cravings:\n
The 4 Ds:\n• Delay (urge will pass in 3-5 minutes)\n• Deep breathe\n• Drink water\n• Do something else\n\nOther techniques:\n• Chew gum, carrot sticks, hard candy\n• Exercise (even 5-min walk)\n• Call support person\n• Use NRT\n• Avoid triggers (coffee, alcohol, stress)\n• Change routines associated with smoking\n• Reward yourself for milestones\n\n🍽️ Managing weight gain (average 5-10 lbs):\n• Not everyone gains weight\n• Much healthier than smoking\n• Exercise\n• Healthy snacks ready\n• Drink water\n• Eat mindfully\n\n🔄 If you slip:\n• One cigarette doesn\'t mean failure\n• Learn from trigger\n• Restart immediately\n• Most people try multiple times before succeeding\n\n📱 Apps and resources:\n• Smokefree.gov\n• quitSTART app\n• 1-800-QUIT-NOW (free coaching)\n• Text programs (sign up at Smokefree.gov)\n• Support groups\n
💚 Remember: Every attempt is practice. Most ex-smokers tried quitting 8-11 times before succeeding permanently.`
      ]
    },
    
    // Allergies
    allergies: {
      keywords: ['allergy', 'allergies', 'allergic', 'hay fever', 'seasonal allergies', 'food allergy', 'anaphylaxis', 'antihistamine'],
      responses: [
        `Managing seasonal allergies:\n\n🤧 Common triggers:\n• Tree pollen (spring)\n• Grass pollen (late spring/summer)\n• Weed pollen (fall)\n• Ragweed (fall)\n• Mold spores\n• Dust mites\n• Pet dander\n\n🤧 Symptoms:\n• Sneezing\n• Runny or stuffy nose\n• Itchy/watery eyes\n• Itchy throat/ears\n• Post-nasal drip\n• Cough (from post-nasal drip)\n• Fatigue\n\n💊 Over-the-counter treatments:\n\nAntihistamines:\n• Cetirizine (Zyrtec) - 24 hour, may cause drowsiness\n• Loratadine (Claritin) - 24 hour, non-drowsy\n• Fexofenadine (Allegra) - 24 hour, non-drowsy\n• Diphenhydramine (Benadryl) - fast-acting but very drowsy\n
Nasal sprays:\n• Fluticasone (Flonase) - steroid, very effective, use daily\n• Triamcinolone (Nasacort) - steroid\n• Cromolyn sodium - preventative\n• Saline spray - safe, can use frequently\n
Eye drops:\n• Ketotifen (Zaditor, Alaway) - antihistamine\n• Artificial tears - wash out allergens\n\nDecongestants:\n• Pseudoephedrine (Sudafed) - behind counter, can raise BP\n• Phenylephrine (PE) - less effective\n• Topical sprays (Afrin) - limit to 3 days (rebound congestion)\n\n🌿 Environmental controls:\n• Check pollen counts (stay in when high)\n• Keep windows closed\n• Use HEPA air purifier\n• Shower before bed\n• Wash bedding in hot water weekly\n• Don\'t dry clothes outside\n• Wear sunglasses outdoors\n• Nasal saline rinse (Neti pot)\n\n💉 Allergy shots (immunotherapy):\n• For severe, persistent allergies\n• 3-5 year commitment\n• Can significantly reduce or eliminate allergies\n• Also available as sublingual tablets for some allergens`,
        `Food allergies vs intolerances:\n\n🍽️ Food Allergy (immune system):\n• Can be life-threatening\n• Symptoms within minutes to 2 hours:\n  - Hives, itching, swelling\n  - Vomiting, diarrhea\n  - Difficulty breathing\n  - Drop in blood pressure\n  - Anaphylaxis\n\nCommon allergens (8 account for 90%):\n• Peanuts\n• Tree nuts\n• Milk\n• Eggs\n• Wheat\n• Soy\n• Fish\n• Shellfish\n\n🍽️ Food Intolerance (digestive system):\n• Not life-threatening\n• Symptoms delayed (hours to days)\n• Usually GI symptoms:\n  - Bloating\n  - Gas\n  - Diarrhea\n  - Cramping\n
Common:\n• Lactose intolerance\n• Gluten sensitivity (non-celiac)\n• Food additives (MSG, sulfites)\n\n🚨 Anaphylaxis - Medical Emergency:\n• Difficulty breathing\n• Swelling of throat/tongue\n• Widespread hives\n• Dizziness/fainting\n• Rapid heartbeat\n• Feeling of impending doom\n
→ Use epinephrine auto-injector immediately (EpiPen)\n→ Call 911\n→ Lie down with legs elevated\n→ Second injection may be needed\n\n🩺 Diagnosis:\n• Skin prick test\n• Blood test (specific IgE)\n• Oral food challenge (supervised)\n• Food/symptom diary\n\n🛡️ Management:\n• Strict avoidance\n• Read all labels\n• Ask about ingredients when eating out\n• Carry epinephrine (if prescribed)\n• Wear medical alert jewelry\n• Have action plan for reactions\n\n⚠️ Note: Food allergies are different from celiac disease (autoimmune response to gluten)`
      ]
    },
    
    // Bone Health
    boneHealth: {
      keywords: ['bone', 'osteoporosis', 'calcium', 'vitamin d', 'bone density', 'fracture risk', 'dexa scan'],
      responses: [
        `Bone health and osteoporosis prevention:\n\n📊 Osteoporosis facts:\n• "Silent disease" - no symptoms until fracture\n• 1 in 2 women, 1 in 4 men over 50 will have fracture\n• Hip and spine fractures most serious\n• Bone mass peaks around age 30\n• After 40, bone loss accelerates\n\n🩺 Risk factors (non-modifiable):\n• Female\n• Age >50\n• Menopause (especially early)\n• Family history\n• Thin/small frame\n• Caucasian or Asian ethnicity\n\n🩺 Risk factors (modifiable):\n• Low calcium/vitamin D\n• Sedentary lifestyle\n• Smoking\n• Excessive alcohol\n• Certain medications (steroids, some seizure meds)\n• Low estrogen/testosterone\n• Eating disorders\n\n🥛 Calcium recommendations:\n• Adults 19-50: 1,000 mg/day\n• Women 51+, Men 71+: 1,200 mg/day\n• Max from supplements: 500 mg at a time (better absorption)\n
Food sources:\n• Dairy (milk, yogurt, cheese)\n• Fortified plant milks\n• Leafy greens\n• Canned salmon/sardines with bones\n• Tofu (if made with calcium)\n• Almonds\n\n☀️ Vitamin D:\n• Adults 19-70: 600 IU/day\n• Adults 71+: 800 IU/day\n• Sources: Sunlight, fatty fish, fortified foods, supplements\n• Many adults deficient - consider testing`,
        `Building and maintaining strong bones:\n\n🏃 Exercise for bone health:\n\nWeight-bearing exercises (force you to work against gravity):\n• Walking\n• Running\n• Dancing\n• Hiking\n• Tennis\n• Stair climbing\n\nResistance exercises:\n• Weight lifting\n• Resistance bands\n• Body weight exercises\n\nBalance exercises (prevent falls):\n• Tai chi\n• Standing on one foot\n• Heel-to-toe walk\n\n❌ Not helpful for bones:\n• Swimming\n• Cycling\n• These are great cardio but not weight-bearing\n\n🩺 Screening:\n• DEXA scan (bone density test)\n• Women 65+\n• Men 70+\n• Younger if risk factors\n• Results: T-score\n  - Normal: -1.0 and above\n  - Osteopenia: -1.0 to -2.5\n  - Osteoporosis: -2.5 and below\n\n💊 Treatment options:\n
Lifestyle (always first):\n• Adequate calcium and vitamin D\n• Weight-bearing exercise\n• Smoking cessation\n• Limit alcohol\n• Fall prevention\n\nMedications:\n• Bisphosphonates (Fosamax, Boniva, Reclast)\n• Denosumab (Prolia) - injection every 6 months\n• Selective estrogen receptor modulators (SERMs)\n• Hormone therapy (for menopausal symptoms also)\n• Teriparatide (Forteo) - for severe osteoporosis\n• Romosozumab (Evenity) - newest option\n\n⚠️ Important:\n• Start with lifestyle interventions\n• Take calcium and vitamin D consistently\n• Regular follow-up DEXA scans\n• Report any fractures immediately`
      ]
    },
    
    // Eye Health
    eyeHealth: {
      keywords: ['eye', 'vision', 'eyesight', 'glasses', 'contact lens', 'cataract', 'glaucoma', 'macular degeneration'],
      responses: [
        `Eye health throughout life:\n\n🩺 Recommended eye exams:\n• Children: Regular pediatric screenings\n• Adults 18-39: Every 5-10 years (if no issues)\n• Adults 40-54: Every 2-4 years\n• Adults 55-64: Every 1-3 years\n• Adults 65+: Every 1-2 years\n• More often if: Diabetes, family history, contact lens wearers, previous eye issues\n\n👁️ Common age-related conditions:\n\nPresbyopia (40s+):\n• Difficulty focusing on close objects\n• Reading glasses needed\n• Progressive until ~60\n\nCataracts (60+ most common):\n• Clouding of lens\n• Blurred vision, glare, faded colors\n• Very treatable with surgery\n• Usually both eyes\n
Glaucoma:\n• Damage to optic nerve (often from pressure)\n• "Silent thief" - no early symptoms\n• Peripheral vision loss first\n• Irreversible but treatable to prevent progression\n• Regular screening crucial\n
Age-related Macular Degeneration (AMD):\n• Central vision loss\n• Two types: Dry (more common, slower) and Wet (more severe)\n• Risk factors: Age, smoking, family history\n• Supplements may help (AREDS2 formula)\n\nDiabetic Retinopathy:\n• Leading cause of blindness in working-age adults\n• Damage to blood vessels in retina\n• Prevention: Blood sugar control\n• Annual eye exams essential\n\n👁️ Dry eye:\n• Very common, especially with age\n• Screen time worsens\n• Treatment: Artificial tears, prescription drops, lifestyle changes\n\n💻 Digital eye strain:\n• Headaches\n• Blurred vision\n• Dry eyes\n• Neck/shoulder pain\n
Prevention:\n• 20-20-20 rule: Every 20 min, look 20 feet away for 20 seconds\n• Position screen arm\'s length away, slightly below eye level\n• Reduce glare\n• Blink consciously\n• Use artificial tears\n• Consider computer glasses`,
        `Protecting your vision:\n\n🕶️ UV protection:\n• UV rays damage eyes\n• Wear sunglasses with 100% UV protection\n• Wide-brimmed hats help\n• Especially important: Near water/snow, high altitude\n\n🥗 Nutrition for eye health:\n
Key nutrients:\n• Vitamin A: Carrots, sweet potatoes, leafy greens\n• Vitamin C: Citrus, berries, peppers\n• Vitamin E: Nuts, seeds, vegetable oils\n• Zinc: Oysters, meat, beans\n• Omega-3s: Fatty fish, flaxseed, walnuts\n• Lutein and Zeaxanthin: Leafy greens, eggs\n• AREDS2 supplement: For AMD\n\n🚫 Don\'t smoke:\n• Major risk factor for AMD, cataracts, optic nerve damage\n• Increases dry eye\n\n💧 Contact lens care:\n• Wash hands before handling\n• Clean and replace as directed\n• Never sleep in unless specifically approved\n• Don\'t swim in contacts\n• Use fresh solution (never \"top off\")\n• Replace case every 3 months\n• If eye becomes red/painful/blurry: Remove and see doctor (risk of serious infection)\n\n⚠️ Warning signs - see eye doctor immediately:\n• Sudden vision loss\n• Flashes of light\n• New floaters (especially many)\n• Curtain over vision\n• Eye pain\n• Chemical exposure\n• Foreign body in eye\n\n👶 Children\'s vision:\n• Amblyopia (lazy eye) - treatable if caught early\n• Strabismus (crossed eyes)\n• Screen time concerns\n• Outdoor time may reduce myopia risk`
      ]
    },
    
    // Skin Care
    skinCare: {
      keywords: ['skin', 'acne', 'sunscreen', 'sun protection', 'skin cancer', 'wrinkles', 'anti-aging', 'skincare', 'moisturizer'],
      responses: [
        `Skin health and protection:\n\n☀️ Sun protection (most important for skin health):\n
Why it matters:\n• UV rays cause: Skin cancer (most common cancer), premature aging, sunburn\n• UVA: Aging rays (penetrate deep, present year-round)\n• UVB: Burning rays\n
Sunscreen basics:\n• Broad-spectrum (UVA and UVB protection)\n• SPF 30 minimum (SPF 50 for extended outdoor time)\n• Apply 15-30 minutes before sun\n• Reapply every 2 hours (more if swimming/sweating)\n• Use enough: 1 oz (shot glass) for full body\n• Don\'t forget: Ears, neck, hands, feet, lips\n
Other protection:\n• Seek shade 10am-4pm\n• Wear protective clothing\n• Wide-brimmed hat\n• UV-blocking sunglasses\n• Avoid tanning beds\n\n🧴 Daily skincare basics:\n
All skin types:\n• Gentle cleanser (twice daily)\n• Moisturizer (twice daily)\n• Sunscreen (morning, reapply as needed)\n• Don\'t over-wash or over-exfoliate\n
Specific concerns:\n• Acne: Salicylic acid, benzoyl peroxide, retinoids (night)\n• Aging: Retinoids, vitamin C, sunscreen\n• Dry skin: Cream-based moisturizer, avoid hot water\n• Oily skin: Gel moisturizer, non-comedogenic products\n\n🩺 Skin cancer warning signs (ABCDE):\n• A - Asymmetry\n• B - Border irregularity\n• C - Color variation\n• D - Diameter (>6mm or pencil eraser)\n• E - Evolving (changing)\n\n⚠️ See dermatologist if:\n• New or changing moles\n• Non-healing sores\n• Unexplained rash\n• Severe acne not responding to OTC\n• Suspicious spots\n• Annual full-body skin check if high risk`,
        `Acne management:\n\n📊 Types of acne:\n• Comedones: Blackheads (open), whiteheads (closed)\n• Papules: Small red bumps\n• Pustules: Pimples with pus\n• Nodules: Large, painful, deep lumps\n• Cysts: Deep, pus-filled, often scar\n\n💊 Over-the-counter treatments:\n
Benzoyl Peroxide:\n• Kills bacteria, removes excess oil\n• 2.5-10% strengths\n• Start low to avoid irritation\n• Can bleach fabric\n
Salicylic Acid:\n• Unclogs pores\n• 0.5-2% strengths\n• Good for blackheads/whiteheads\n
Adapalene (Differin):\n• Retinoid, now OTC\n• Unclogs pores, prevents new acne\n• Apply thin layer at night\n• Takes 8-12 weeks to see full effect\n• Start 2-3x/week, increase gradually\n
Sulfur:\n• Absorbs excess oil\n• Often in spot treatments\n
💊 Prescription options:\n• Topical retinoids (tretinoin, tazarotene)\n• Topical antibiotics (clindamycin, erythromycin)\n• Oral antibiotics (doxycycline, minocycline)\n• Hormonal treatments (birth control, spironolactone)\n• Isotretinoin (Accutane) - for severe acne\n\n🧴 Skincare routine for acne:\nMorning:\n• Gentle cleanser\n• Moisturizer (non-comedogenic)\n• Sunscreen (essential - many acne treatments increase sun sensitivity)\n
Evening:\n• Cleanser\n• Acne treatment (benzoyl peroxide or adapalene)\n• Moisturizer\n
💡 Tips:\n• Don\'t pick or pop (causes scarring)\n• Clean phone screen regularly\n• Change pillowcases weekly\n• Non-comedogenic makeup\n• Remove makeup before bed\n• Be patient (8-12 weeks for improvement)\n• See dermatologist if severe or scarring\n
⚠️ Common mistakes:\n• Over-washing (stripping skin makes it produce more oil)\n• Too many products at once\n• Giving up too soon\n• Not using sunscreen\n• Popping pimples`
      ]
    }
  };

  // Analyze symptoms and return AI analysis
  analyzeSymptoms(symptoms) {
    const possibleConditions = [];
    const allRecommendations = new Set();
    const allPrecautions = new Set();
    let maxSeverity = 'low';
    let knownSymptomsCount = 0;

    symptoms.forEach(symptom => {
      const symptomKey = symptom.name.toLowerCase();
      const symptomData = this.symptomKnowledgeBase[symptomKey];
      if (symptomData) {
        knownSymptomsCount++;
        symptomData.possibleConditions.forEach(condition => {
          possibleConditions.push(condition);
          if (this.getSeverityLevel(condition.severity) > this.getSeverityLevel(maxSeverity)) {
            maxSeverity = condition.severity;
          }
        });
        symptomData.recommendations.forEach(rec => allRecommendations.add(rec));
        symptomData.precautions.forEach(prec => allPrecautions.add(prec));
      }
    });

    // If no known symptoms found, provide generic analysis
    if (knownSymptomsCount === 0) {
      possibleConditions.push(
        { name: 'General Discomfort', confidence: 0.60, severity: 'mild' },
        { name: 'Minor Infection', confidence: 0.45, severity: 'mild' },
        { name: 'Stress-Related Symptoms', confidence: 0.40, severity: 'mild' }
      );
      allRecommendations.add('Rest and monitor your symptoms');
      allRecommendations.add('Stay hydrated');
      allRecommendations.add('Get adequate sleep');
      allPrecautions.add('Seek medical attention if symptoms worsen or persist');
      allPrecautions.add('Monitor for additional symptoms');
    }

    // Determine urgency based on severity
    const urgencyMap = {
      'mild': 'low',
      'moderate': 'medium',
      'severe': 'high',
      'emergency': 'emergency'
    };

    return {
      possibleConditions: this.deduplicateConditions(possibleConditions),
      recommendations: Array.from(allRecommendations).length > 0 
        ? Array.from(allRecommendations) 
        : ['Rest and monitor your symptoms', 'Stay hydrated'],
      precautions: Array.from(allPrecautions).length > 0 
        ? Array.from(allPrecautions) 
        : ['Consult a healthcare provider if symptoms persist'],
      urgency: urgencyMap[maxSeverity] || 'medium'
    };
  }

  // Get chat response based on user message
  getChatResponse(message, category = 'general') {
    const lowerMessage = message.toLowerCase();
    
    // Priority 1: Exact keyword matches in knowledge base
    const matches = [];
    
    for (const [cat, data] of Object.entries(this.chatKnowledgeBase)) {
      if (cat === 'general') continue;
      
      let matchScore = 0;
      let matchedKeywords = [];
      
      for (const keyword of data.keywords) {
        // Exact phrase match gets higher score
        if (lowerMessage.includes(keyword.toLowerCase())) {
          // Longer keyword matches get higher priority
          matchScore += keyword.length;
          matchedKeywords.push(keyword);
        }
      }
      
      if (matchScore > 0) {
        matches.push({
          category: cat,
          data: data,
          score: matchScore,
          keywords: matchedKeywords
        });
      }
    }
    
    // Sort by match score (highest first)
    matches.sort((a, b) => b.score - a.score);
    
    // If we have good matches, return the best one
    if (matches.length > 0) {
      const bestMatch = matches[0];
      const responses = bestMatch.data.responses;
      
      // Pick a response (random if multiple, or first if detailed)
      const response = responses.length > 1 
        ? responses[Math.floor(Math.random() * responses.length)]
        : responses[0];
      
      return {
        category: bestMatch.category,
        response: response,
        confidence: Math.min(0.95, 0.70 + (bestMatch.score / 100))
      };
    }
    
    // Priority 2: Check for greetings
    if (lowerMessage.match(/^(hi|hello|hey|good morning|good afternoon|good evening|greetings|howdy)/)) {
      const greetings = this.chatKnowledgeBase.general.greetings;
      return {
        category: 'general',
        response: greetings[Math.floor(Math.random() * greetings.length)],
        confidence: 0.95
      };
    }
    
    // Priority 3: Check for gratitude/closing
    if (lowerMessage.match(/(thank|thanks|bye|goodbye|see you|take care)/)) {
      return {
        category: 'general',
        response: "You're welcome! I'm here anytime you have health questions. Take care and stay healthy! 🌟",
        confidence: 0.90
      };
    }
    
    // Priority 4: Check for help/general guidance request
    if (lowerMessage.match(/(help|what can you do|what do you know|capabilities|topics)/)) {
      return {
        category: 'general',
        response: `I can help you with a wide range of health topics! Here are some things I know about:

🏥 **Symptoms & Conditions**
- Cold, flu, COVID-19, fever
- Headaches & migraines
- Stomach issues, nausea, diarrhea, constipation
- Allergies, asthma

💊 **Medicines & Treatments**
- Pain relievers (acetaminophen, ibuprofen, etc.)
- Vitamins & supplements
- How to take medications safely

🥗 **Nutrition & Diet**
- Healthy eating guidelines
- Weight management
- Specific diets (Mediterranean, DASH, etc.)

🏃 **Exercise & Fitness**
- Workout recommendations
- Exercise safety
- Beginner plans

🧠 **Mental Health**
- Stress & anxiety management
- Depression information
- Sleep improvement

❤️ **Chronic Conditions**
- Diabetes, blood pressure, heart health
- Bone health, eye health

🚨 **First Aid & Emergency**
- When to call 911
- First aid basics
- Poison control

What would you like to know about?`,
        confidence: 0.90
      };
    }
    
    // Fallback response with context awareness
    return {
      category: 'general',
      response: this.chatKnowledgeBase.general.fallback,
      confidence: 0.50
    };
  }

  // Helper: Get severity level as number for comparison
  getSeverityLevel(severity) {
    const levels = { 'low': 1, 'mild': 2, 'moderate': 3, 'high': 4, 'severe': 5, 'emergency': 6 };
    return levels[severity] || 0;
  }

  // Helper: Deduplicate conditions and sort by confidence
  deduplicateConditions(conditions) {
    const unique = new Map();
    conditions.forEach(c => {
      if (!unique.has(c.name) || unique.get(c.name).confidence < c.confidence) {
        unique.set(c.name, c);
      }
    });
    return Array.from(unique.values()).sort((a, b) => b.confidence - a.confidence);
  }

  // Get health tip of the day
  getHealthTip() {
    const tips = [
      'Drink at least 8 glasses of water daily to stay hydrated.',
      'Take a 10-minute walk after meals to improve digestion.',
      'Practice deep breathing for 5 minutes daily to reduce stress.',
      'Get 7-9 hours of quality sleep each night.',
      'Eat a variety of colorful fruits and vegetables for optimal nutrition.',
      'Limit screen time before bed to improve sleep quality.',
      'Stretch for 5 minutes every hour if you sit for long periods.',
      'Wash your hands regularly to prevent illness spread.',
      'Take breaks from work to prevent burnout.',
      'Practice gratitude daily for better mental health.'
    ];
    return tips[Math.floor(Math.random() * tips.length)];
  }

  // Get medicine guidance
  getMedicineGuidance(medicineName) {
    const guidance = {
      general: [
        'Take medication exactly as prescribed by your doctor.',
        'Do not skip doses or double up if you miss one.',
        'Store medications in a cool, dry place away from children.',
        'Check expiration dates before taking any medication.',
        'Report any side effects to your healthcare provider.'
      ],
      antibiotics: [
        'Complete the full course even if you feel better.',
        'Take at regular intervals as prescribed.',
        'Some antibiotics interact with dairy - check with your pharmacist.',
        'May reduce effectiveness of birth control pills.'
      ],
      painkillers: [
        'Take with food to reduce stomach upset.',
        'Do not exceed recommended dosage.',
        'Avoid alcohol while taking pain medication.',
        'Do not take for extended periods without medical supervision.'
      ]
    };

    const lowerName = medicineName.toLowerCase();
    if (lowerName.includes('antibiotic')) {
      return guidance.antibiotics;
    } else if (lowerName.includes('pain') || lowerName.includes('ibuprofen') || lowerName.includes('paracetamol')) {
      return guidance.painkillers;
    }
    return guidance.general;
  }
}

module.exports = new AIResponseService();
