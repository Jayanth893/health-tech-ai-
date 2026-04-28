const express = require('express');
const router = express.Router();
const Medicine = require('../models/Medicine');
const { protect } = require('../middleware/auth.middleware');

// @route   POST /api/medicine
// @desc    Create a new medicine reminder
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { name, dosage, type, frequency, reminderTime, quantity, notes, startDate, endDate } = req.body;
    
    const newMedicine = new Medicine({
      userId: req.user.id,
      name,
      dosage,
      type,
      frequency,
      reminderTime,
      quantity,
      notes,
      startDate,
      endDate
    });
    
    await newMedicine.save();
    
    res.status(201).json({
      success: true,
      message: 'Medicine reminder created successfully',
      data: newMedicine
    });
  } catch (error) {
    console.error('Error creating medicine reminder:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating medicine reminder',
      error: error.message
    });
  }
});

// @route   GET /api/medicine
// @desc    Get all medicines for a user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { isActive } = req.query;
    
    const query = { userId: req.user.id };
    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }
    
    const medicines = await Medicine.find(query)
      .sort({ reminderTime: 1 })
      .exec();
    
    res.status(200).json({
      success: true,
      data: medicines
    });
  } catch (error) {
    console.error('Error fetching medicines:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching medicines',
      error: error.message
    });
  }
});

// @route   GET /api/medicine/today
// @desc    Get medicines for today
// @access  Private
router.get('/today', protect, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const medicines = await Medicine.find({
      userId: req.user.id,
      isActive: true,
      startDate: { $lte: today },
      $or: [
        { endDate: { $gte: today } },
        { endDate: null }
      ]
    }).sort({ reminderTime: 1 });
    
    res.status(200).json({
      success: true,
      data: medicines
    });
  } catch (error) {
    console.error('Error fetching today\'s medicines:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching today\'s medicines',
      error: error.message
    });
  }
});

// @route   GET /api/medicine/:id
// @desc    Get a specific medicine
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const medicine = await Medicine.findOne({
      _id: req.params.id,
      userId: req.user.id
    });
    
    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: 'Medicine not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: medicine
    });
  } catch (error) {
    console.error('Error fetching medicine:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching medicine',
      error: error.message
    });
  }
});

// @route   PUT /api/medicine/:id
// @desc    Update a medicine
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const { name, dosage, type, frequency, reminderTime, quantity, notes, isActive, startDate, endDate } = req.body;
    
    const medicine = await Medicine.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { name, dosage, type, frequency, reminderTime, quantity, notes, isActive, startDate, endDate },
      { new: true, runValidators: true }
    );
    
    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: 'Medicine not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Medicine updated successfully',
      data: medicine
    });
  } catch (error) {
    console.error('Error updating medicine:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating medicine',
      error: error.message
    });
  }
});

// @route   POST /api/medicine/:id/take
// @desc    Mark medicine as taken
// @access  Private
router.post('/:id/take', protect, async (req, res) => {
  try {
    const { notes } = req.body;
    
    const medicine = await Medicine.findOne({
      _id: req.params.id,
      userId: req.user.id
    });
    
    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: 'Medicine not found'
      });
    }
    
    // Add to taken history
    medicine.takenHistory.push({
      date: new Date(),
      taken: true,
      notes
    });
    
    // Decrement remaining quantity
    if (medicine.quantity.remaining > 0) {
      medicine.quantity.remaining -= 1;
    }
    
    await medicine.save();
    
    res.status(200).json({
      success: true,
      message: 'Medicine marked as taken',
      data: medicine
    });
  } catch (error) {
    console.error('Error marking medicine as taken:', error);
    res.status(500).json({
      success: false,
      message: 'Error marking medicine as taken',
      error: error.message
    });
  }
});

// @route   DELETE /api/medicine/:id
// @desc    Delete a medicine
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const medicine = await Medicine.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });
    
    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: 'Medicine not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Medicine deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting medicine:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting medicine',
      error: error.message
    });
  }
});

module.exports = router;
