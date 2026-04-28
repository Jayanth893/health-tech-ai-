const express = require('express');
const router = express.Router();
const Symptom = require('../models/Symptom');
const { protect } = require('../middleware/auth.middleware');

// @route   POST /api/symptom
// @desc    Create a new symptom check
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { symptoms, aiAnalysis } = req.body;
    
    const newSymptom = new Symptom({
      userId: req.user.id,
      symptoms,
      aiAnalysis,
      status: 'analyzing'
    });
    
    await newSymptom.save();
    
    res.status(201).json({
      success: true,
      message: 'Symptom check created successfully',
      data: newSymptom
    });
  } catch (error) {
    console.error('Error creating symptom check:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating symptom check',
      error: error.message
    });
  }
});

// @route   GET /api/symptom
// @desc    Get all symptom checks for a user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    
    const query = { userId: req.user.id };
    if (status) {
      query.status = status;
    }
    
    const symptoms = await Symptom.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();
    
    const count = await Symptom.countDocuments(query);
    
    res.status(200).json({
      success: true,
      data: symptoms,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: count,
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching symptoms:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching symptoms',
      error: error.message
    });
  }
});

// @route   GET /api/symptom/:id
// @desc    Get a specific symptom check
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const symptom = await Symptom.findOne({
      _id: req.params.id,
      userId: req.user.id
    });
    
    if (!symptom) {
      return res.status(404).json({
        success: false,
        message: 'Symptom check not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: symptom
    });
  } catch (error) {
    console.error('Error fetching symptom:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching symptom',
      error: error.message
    });
  }
});

// @route   PUT /api/symptom/:id
// @desc    Update a symptom check (e.g., add AI analysis)
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const { symptoms, aiAnalysis, status } = req.body;
    
    const symptom = await Symptom.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { symptoms, aiAnalysis, status },
      { new: true, runValidators: true }
    );
    
    if (!symptom) {
      return res.status(404).json({
        success: false,
        message: 'Symptom check not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Symptom check updated successfully',
      data: symptom
    });
  } catch (error) {
    console.error('Error updating symptom:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating symptom',
      error: error.message
    });
  }
});

// @route   DELETE /api/symptom/:id
// @desc    Delete a symptom check
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const symptom = await Symptom.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });
    
    if (!symptom) {
      return res.status(404).json({
        success: false,
        message: 'Symptom check not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Symptom check deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting symptom:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting symptom',
      error: error.message
    });
  }
});

module.exports = router;
