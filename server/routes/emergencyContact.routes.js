const express = require('express');
const router = express.Router();
const EmergencyContact = require('../models/EmergencyContact');
const { protect } = require('../middleware/auth.middleware');

// @route   POST /api/emergency-contact
// @desc    Create a new emergency contact
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { name, relation, phone, email, address, isPrimary, priority, notes } = req.body;
    
    // If setting as primary, remove primary from other contacts
    if (isPrimary) {
      await EmergencyContact.updateMany(
        { userId: req.user.id, isPrimary: true },
        { isPrimary: false }
      );
    }
    
    const newContact = new EmergencyContact({
      userId: req.user.id,
      name,
      relation,
      phone,
      email,
      address,
      isPrimary,
      priority,
      notes
    });
    
    await newContact.save();
    
    res.status(201).json({
      success: true,
      message: 'Emergency contact created successfully',
      data: newContact
    });
  } catch (error) {
    console.error('Error creating emergency contact:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating emergency contact',
      error: error.message
    });
  }
});

// @route   GET /api/emergency-contact
// @desc    Get all emergency contacts for a user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const contacts = await EmergencyContact.find({ userId: req.user.id })
      .sort({ priority: -1, createdAt: -1 })
      .exec();
    
    res.status(200).json({
      success: true,
      data: contacts
    });
  } catch (error) {
    console.error('Error fetching emergency contacts:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching emergency contacts',
      error: error.message
    });
  }
});

// @route   GET /api/emergency-contact/primary
// @desc    Get primary emergency contact
// @access  Private
router.get('/primary', protect, async (req, res) => {
  try {
    const contact = await EmergencyContact.findOne({
      userId: req.user.id,
      isPrimary: true
    });
    
    res.status(200).json({
      success: true,
      data: contact
    });
  } catch (error) {
    console.error('Error fetching primary emergency contact:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching primary emergency contact',
      error: error.message
    });
  }
});

// @route   GET /api/emergency-contact/:id
// @desc    Get a specific emergency contact
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const contact = await EmergencyContact.findOne({
      _id: req.params.id,
      userId: req.user.id
    });
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Emergency contact not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: contact
    });
  } catch (error) {
    console.error('Error fetching emergency contact:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching emergency contact',
      error: error.message
    });
  }
});

// @route   PUT /api/emergency-contact/:id
// @desc    Update an emergency contact
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const { name, relation, phone, email, address, isPrimary, priority, notes } = req.body;
    
    // If setting as primary, remove primary from other contacts
    if (isPrimary) {
      await EmergencyContact.updateMany(
        { userId: req.user.id, _id: { $ne: req.params.id }, isPrimary: true },
        { isPrimary: false }
      );
    }
    
    const contact = await EmergencyContact.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { name, relation, phone, email, address, isPrimary, priority, notes },
      { new: true, runValidators: true }
    );
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Emergency contact not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Emergency contact updated successfully',
      data: contact
    });
  } catch (error) {
    console.error('Error updating emergency contact:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating emergency contact',
      error: error.message
    });
  }
});

// @route   DELETE /api/emergency-contact/:id
// @desc    Delete an emergency contact
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const contact = await EmergencyContact.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Emergency contact not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Emergency contact deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting emergency contact:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting emergency contact',
      error: error.message
    });
  }
});

module.exports = router;
