const express = require('express');
const router = express.Router();
const aiResponseService = require('../services/aiResponse.service');
const Symptom = require('../models/Symptom');
const AIResult = require('../models/AIResult');
const { protect } = require('../middleware/auth.middleware');

// Medical disclaimer - must be included in all AI responses
const MEDICAL_DISCLAIMER = 'This AI analysis is for informational purposes only and should not replace professional medical advice. Always consult with a qualified healthcare provider for medical concerns.';

// @route   POST /api/ai/analyze-symptoms
// @desc    Analyze symptoms using AI
// @access  Public
router.post('/analyze-symptoms', async (req, res) => {
  try {
    const { symptoms, additionalContext, userLocation } = req.body;
    
    if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Symptoms array is required'
      });
    }
    
    // Analyze symptoms using AI service
    const analysis = aiResponseService.analyzeSymptoms(symptoms);
    
    // Only save to database if user is authenticated
    let symptomId = null;
    let aiResultId = null;
    
    if (req.user && req.user.id) {
      // Create symptom record
      const newSymptom = new Symptom({
        userId: req.user.id,
        symptoms,
        aiAnalysis: analysis,
        status: 'completed'
      });
      
      await newSymptom.save();
      symptomId = newSymptom._id;
      
      // Create AI result record
      const newAIResult = new AIResult({
        userId: req.user.id,
        symptomCheckId: newSymptom._id,
        analysisType: 'symptom_analysis',
        inputData: {
          symptoms,
          additionalContext,
          userLocation
        },
        primaryFindings: analysis.possibleConditions.map(c => ({
          condition: c.name,
          confidence: c.confidence,
          severity: c.severity,
          urgency: analysis.urgency
        })),
        recommendations: analysis.recommendations.map(r => ({
          type: 'immediate',
          action: r,
          priority: analysis.urgency === 'emergency' ? 'urgent' : 'medium'
        })),
        precautions: analysis.precautions,
        disclaimer: MEDICAL_DISCLAIMER,
        confidenceScore: analysis.possibleConditions.length > 0 
          ? Math.max(...analysis.possibleConditions.map(c => c.confidence)) * 100 
          : 50,
        modelVersion: '1.0.0',
        processingTime: 0
      });
      
      await newAIResult.save();
      aiResultId = newAIResult._id;
    }
    
    res.status(200).json({
      success: true,
      message: 'Symptom analysis completed',
      data: {
        analysis,
        disclaimer: MEDICAL_DISCLAIMER,
        symptomId,
        aiResultId
      }
    });
  } catch (error) {
    console.error('Error analyzing symptoms:', error);
    res.status(500).json({
      success: false,
      message: 'Error analyzing symptoms',
      error: error.message
    });
  }
});

// @route   POST /api/ai/chat
// @desc    Get AI chat response
// @access  Public
router.post('/chat', async (req, res) => {
  try {
    const { message, sessionId, category } = req.body;
    
    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'Message is required'
      });
    }
    
    // Get AI response from comprehensive knowledge base
    const aiResponse = aiResponseService.getChatResponse(message, category);
    
    // Log chat for analytics if user is authenticated
    if (req.user && req.user.id) {
      // Could save chat history here if needed
      console.log(`Chat logged for user: ${req.user.id}`);
    }
    
    res.status(200).json({
      success: true,
      data: {
        response: aiResponse.response,
        category: aiResponse.category,
        confidence: aiResponse.confidence,
        disclaimer: MEDICAL_DISCLAIMER
      }
    });
  } catch (error) {
    console.error('Error getting AI chat response:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting AI chat response',
      error: error.message
    });
  }
});

// @route   GET /api/ai/health-tip
// @desc    Get a daily health tip
// @access  Private
router.get('/health-tip', protect, async (req, res) => {
  try {
    const healthTip = aiResponseService.getHealthTip();
    
    res.status(200).json({
      success: true,
      data: {
        tip: healthTip,
        disclaimer: 'This health tip is for general wellness information and should not replace professional medical advice.'
      }
    });
  } catch (error) {
    console.error('Error getting health tip:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting health tip',
      error: error.message
    });
  }
});

// @route   POST /api/ai/medicine-guidance
// @desc    Get medicine guidance
// @access  Private
router.post('/medicine-guidance', protect, async (req, res) => {
  try {
    const { medicineName } = req.body;
    
    if (!medicineName) {
      return res.status(400).json({
        success: false,
        message: 'Medicine name is required'
      });
    }
    
    const guidance = aiResponseService.getMedicineGuidance(medicineName);
    
    res.status(200).json({
      success: true,
      data: {
        guidance,
        disclaimer: 'This medicine guidance is for informational purposes only. Always follow your doctor\'s instructions and consult your pharmacist for specific questions.'
      }
    });
  } catch (error) {
    console.error('Error getting medicine guidance:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting medicine guidance',
      error: error.message
    });
  }
});

// @route   POST /api/ai/optimal-medicine-time
// @desc    Get optimal medicine timing based on user profile
// @access  Private
router.post('/optimal-medicine-time', protect, async (req, res) => {
  try {
    const { medicineName, currentSchedule } = req.body;
    
    // AI-powered timing suggestions based on medicine type
    const timingSuggestions = {
      'antibiotic': {
        optimalTimes: ['08:00', '20:00'],
        reason: 'Antibiotics work best when taken at consistent intervals, typically every 12 hours.',
        withFood: true
      },
      'painkiller': {
        optimalTimes: ['08:00', '14:00', '20:00'],
        reason: 'Pain medication should be taken at regular intervals to maintain effectiveness.',
        withFood: true
      },
      'blood pressure': {
        optimalTimes: ['06:00', '18:00'],
        reason: 'Blood pressure medication is most effective when taken in the morning and evening.',
        withFood: false
      },
      'thyroid': {
        optimalTimes: ['07:00'],
        reason: 'Thyroid medication should be taken first thing in the morning on an empty stomach.',
        withFood: false
      },
      'default': {
        optimalTimes: ['08:00', '20:00'],
        reason: 'Consistent timing helps maintain medication effectiveness.',
        withFood: true
      }
    };
    
    const lowerName = medicineName.toLowerCase();
    let suggestion = timingSuggestions.default;
    
    if (lowerName.includes('antibiotic')) suggestion = timingSuggestions.antibiotic;
    else if (lowerName.includes('pain') || lowerName.includes('ibuprofen') || lowerName.includes('paracetamol')) suggestion = timingSuggestions.painkiller;
    else if (lowerName.includes('blood pressure') || lowerName.includes('bp')) suggestion = timingSuggestions.blood_pressure;
    else if (lowerName.includes('thyroid')) suggestion = timingSuggestions.thyroid;
    
    res.status(200).json({
      success: true,
      data: {
        ...suggestion,
        disclaimer: 'These timing suggestions are general guidelines. Always follow your doctor\'s specific instructions for medication timing.'
      }
    });
  } catch (error) {
    console.error('Error getting optimal medicine time:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting optimal medicine time',
      error: error.message
    });
  }
});

// @route   POST /api/ai/missed-dose-analysis
// @desc    Analyze missed dose and provide guidance
// @access  Private
router.post('/missed-dose-analysis', protect, async (req, res) => {
  try {
    const { medicineName, scheduledTime, missedTime, doseNumber } = req.body;
    
    // Calculate time difference
    const scheduled = new Date(scheduledTime);
    const missed = new Date(missedTime);
    const hoursMissed = Math.abs(missed - scheduled) / (1000 * 60 * 60);
    
    let guidance = {
      action: '',
      reason: '',
      severity: 'low',
      nextSteps: []
    };
    
    if (hoursMissed < 2) {
      guidance = {
        action: 'Take the missed dose as soon as you remember',
        reason: 'It has been less than 2 hours since the scheduled time.',
        severity: 'low',
        nextSteps: ['Take the missed dose now', 'Continue with your regular schedule', 'Do not double the next dose']
      };
    } else if (hoursMissed < 6) {
      guidance = {
        action: 'Take the missed dose if it\'s not close to your next scheduled dose',
        reason: 'It has been 2-6 hours since the scheduled time.',
        severity: 'medium',
        nextSteps: ['Check if it\'s close to your next dose', 'If not, take the missed dose', 'Skip if close to next dose', 'Do not double doses']
      };
    } else {
      guidance = {
        action: 'Skip the missed dose and continue with your regular schedule',
        reason: 'It has been more than 6 hours since the scheduled time.',
        severity: 'high',
        nextSteps: ['Skip the missed dose', 'Take your next dose at the scheduled time', 'Do not double doses', 'Contact your doctor if concerned']
      };
    }
    
    res.status(200).json({
      success: true,
      data: {
        ...guidance,
        hoursMissed: Math.round(hoursMissed * 10) / 10,
        disclaimer: 'This guidance is general. Always consult your doctor or pharmacist for specific advice about missed doses.'
      }
    });
  } catch (error) {
    console.error('Error analyzing missed dose:', error);
    res.status(500).json({
      success: false,
      message: 'Error analyzing missed dose',
      error: error.message
    });
  }
});

// @route   POST /api/ai/doctor-consultation
// @desc    Suggest when to consult a doctor based on symptoms
// @access  Private
router.post('/doctor-consultation', protect, async (req, res) => {
  try {
    const { symptoms, duration, severity } = req.body;
    
    if (!symptoms || !Array.isArray(symptoms)) {
      return res.status(400).json({
        success: false,
        message: 'Symptoms array is required'
      });
    }
    
    // Analyze urgency
    let urgency = 'routine';
    let timeframe = 'within a week';
    let reasons = [];
    
    const severeSymptoms = ['chest pain', 'difficulty breathing', 'severe headache', 'sudden vision loss', 'numbness', 'slurred speech'];
    const urgentSymptoms = ['high fever', 'persistent cough', 'severe pain', 'vomiting', 'diarrhea'];
    
    const hasSevere = symptoms.some(s => severeSymptoms.includes(s.toLowerCase()));
    const hasUrgent = symptoms.some(s => urgentSymptoms.includes(s.toLowerCase()));
    
    if (hasSevere || severity === 'severe') {
      urgency = 'emergency';
      timeframe = 'immediately - call emergency services';
      reasons.push('Severe symptoms detected');
    } else if (hasUrgent || severity === 'moderate' || (duration && duration > '3 days')) {
      urgency = 'urgent';
      timeframe = 'within 24-48 hours';
      reasons.push('Urgent symptoms or prolonged duration');
    } else {
      urgency = 'routine';
      timeframe = 'within a week';
      reasons.push('General health concern');
    }
    
    res.status(200).json({
      success: true,
      data: {
        urgency,
        timeframe,
        reasons,
        recommendation: urgency === 'emergency' 
          ? 'Seek immediate emergency care'
          : urgency === 'urgent'
          ? 'Schedule an urgent appointment'
          : 'Schedule a routine checkup',
        disclaimer: 'This is an AI suggestion. If you are unsure about the severity of your condition, always err on the side of caution and consult a healthcare professional.'
      }
    });
  } catch (error) {
    console.error('Error providing doctor consultation suggestion:', error);
    res.status(500).json({
      success: false,
      message: 'Error providing doctor consultation suggestion',
      error: error.message
    });
  }
});

// @route   POST /api/ai/feedback
// @desc    Submit feedback on AI analysis
// @access  Private
router.post('/feedback', protect, async (req, res) => {
  try {
    const { aiResultId, helpful, accuracy, comments } = req.body;
    
    if (!aiResultId) {
      return res.status(400).json({
        success: false,
        message: 'AI Result ID is required'
      });
    }
    
    const aiResult = await AIResult.findOneAndUpdate(
      { _id: aiResultId, userId: req.user.id },
      {
        userFeedback: {
          helpful,
          accuracy,
          comments,
          providedAt: new Date()
        }
      },
      { new: true }
    );
    
    if (!aiResult) {
      return res.status(404).json({
        success: false,
        message: 'AI Result not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Feedback recorded successfully',
      data: aiResult
    });
  } catch (error) {
    console.error('Error recording feedback:', error);
    res.status(500).json({
      success: false,
      message: 'Error recording feedback',
      error: error.message
    });
  }
});

module.exports = router;
