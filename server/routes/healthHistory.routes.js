const express = require('express');
const router = express.Router();
const HealthHistory = require('../models/HealthHistory');
const { protect } = require('../middleware/auth.middleware');

// @route   POST /api/health-history
// @desc    Create a new health history record
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { type, title, description, doctor, date, findings, diagnosis, treatment, medications, followUpDate, attachments, tags, isConfidential } = req.body;
    
    const newRecord = new HealthHistory({
      userId: req.user.id,
      type,
      title,
      description,
      doctor,
      date,
      findings,
      diagnosis,
      treatment,
      medications,
      followUpDate,
      attachments,
      tags,
      isConfidential
    });
    
    await newRecord.save();
    
    res.status(201).json({
      success: true,
      message: 'Health history record created successfully',
      data: newRecord
    });
  } catch (error) {
    console.error('Error creating health history record:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating health history record',
      error: error.message
    });
  }
});

// @route   GET /api/health-history
// @desc    Get all health history records for a user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { page = 1, limit = 10, type, startDate, endDate } = req.query;
    
    const query = { userId: req.user.id };
    if (type) {
      query.type = type;
    }
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }
    
    const records = await HealthHistory.find(query)
      .sort({ date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();
    
    const count = await HealthHistory.countDocuments(query);
    
    res.status(200).json({
      success: true,
      data: records,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: count,
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching health history:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching health history',
      error: error.message
    });
  }
});

// @route   GET /api/health-history/summary
// @desc    Get health history summary by type
// @access  Private
router.get('/summary', protect, async (req, res) => {
  try {
    const summary = await HealthHistory.aggregate([
      { $match: { userId: req.user.id } },
      { $group: {
        _id: '$type',
        count: { $sum: 1 },
        lastDate: { $max: '$date' }
      }},
      { $sort: { count: -1 } }
    ]);
    
    res.status(200).json({
      success: true,
      data: summary
    });
  } catch (error) {
    console.error('Error fetching health history summary:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching health history summary',
      error: error.message
    });
  }
});

// @route   GET /api/health-history/:id
// @desc    Get a specific health history record
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const record = await HealthHistory.findOne({
      _id: req.params.id,
      userId: req.user.id
    });
    
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Health history record not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: record
    });
  } catch (error) {
    console.error('Error fetching health history record:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching health history record',
      error: error.message
    });
  }
});

// @route   PUT /api/health-history/:id
// @desc    Update a health history record
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const { type, title, description, doctor, date, findings, diagnosis, treatment, medications, followUpDate, attachments, tags, isConfidential } = req.body;
    
    const record = await HealthHistory.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { type, title, description, doctor, date, findings, diagnosis, treatment, medications, followUpDate, attachments, tags, isConfidential },
      { new: true, runValidators: true }
    );
    
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Health history record not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Health history record updated successfully',
      data: record
    });
  } catch (error) {
    console.error('Error updating health history record:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating health history record',
      error: error.message
    });
  }
});

// @route   DELETE /api/health-history/:id
// @desc    Delete a health history record
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const record = await HealthHistory.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });
    
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Health history record not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Health history record deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting health history record:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting health history record',
      error: error.message
    });
  }
});

module.exports = router;
