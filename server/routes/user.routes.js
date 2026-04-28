const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { protect } = require('../middleware/auth.middleware');

// Helper function
const sendError = (res, message, status = 400) => {
  return res.status(status).json({ success: false, message });
};

// @route   GET /api/user/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password -refreshTokens -otp -resetPasswordToken');
    
    res.json({
      success: true,
      data: { user }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    sendError(res, 'Failed to get profile', 500);
  }
});

// @route   PUT /api/user/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', protect, [
  body('name').optional().trim().isLength({ min: 2, max: 50 }).withMessage('Name must be 2-50 characters'),
  body('phone').optional().isMobilePhone().withMessage('Please provide a valid phone number'),
  body('dateOfBirth').optional().isISO8601().withMessage('Please provide a valid date'),
  body('gender').optional().isIn(['male', 'female', 'other', 'prefer-not-to-say']).withMessage('Invalid gender value'),
  body('bloodGroup').optional().isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']).withMessage('Invalid blood group')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const allowedUpdates = ['name', 'phone', 'dateOfBirth', 'gender', 'bloodGroup', 'height', 'weight', 'avatar'];
    const updates = {};
    
    Object.keys(req.body).forEach(key => {
      if (allowedUpdates.includes(key)) {
        updates[key] = req.body[key];
      }
    });

    const user = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      { new: true, runValidators: true }
    ).select('-password -refreshTokens -otp -resetPasswordToken');

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: { user }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    sendError(res, 'Failed to update profile', 500);
  }
});

// @route   PUT /api/user/change-password
// @desc    Change password
// @access  Private
router.put('/change-password', protect, [
  body('currentPassword').exists().withMessage('Current password is required'),
  body('newPassword')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).withMessage('Password must contain uppercase, lowercase, and number')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');

    // Verify current password
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return sendError(res, 'Current password is incorrect', 400);
    }

    // Update password
    user.password = newPassword;
    user.refreshTokens = []; // Clear all sessions
    await user.save();

    res.json({
      success: true,
      message: 'Password changed successfully. Please login again.'
    });
  } catch (error) {
    console.error('Change password error:', error);
    sendError(res, 'Failed to change password', 500);
  }
});

// @route   PUT /api/user/preferences
// @desc    Update user preferences
// @access  Private
router.put('/preferences', protect, async (req, res) => {
  try {
    const { language, notifications, darkMode } = req.body;
    
    const user = await User.findById(req.user._id);
    
    if (language) user.preferences.language = language;
    if (notifications) user.preferences.notifications = { ...user.preferences.notifications, ...notifications };
    if (typeof darkMode === 'boolean') user.preferences.darkMode = darkMode;
    
    await user.save({ validateBeforeSave: false });

    res.json({
      success: true,
      message: 'Preferences updated successfully',
      data: { preferences: user.preferences }
    });
  } catch (error) {
    console.error('Update preferences error:', error);
    sendError(res, 'Failed to update preferences', 500);
  }
});

// @route   PUT /api/user/emergency-contact
// @desc    Update emergency contact
// @access  Private
router.put('/emergency-contact', protect, [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('phone').isMobilePhone().withMessage('Please provide a valid phone number'),
  body('relationship').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { name, phone, relationship } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        emergencyContact: { name, phone, relationship }
      },
      { new: true }
    ).select('-password -refreshTokens -otp -resetPasswordToken');

    res.json({
      success: true,
      message: 'Emergency contact updated successfully',
      data: { emergencyContact: user.emergencyContact }
    });
  } catch (error) {
    console.error('Update emergency contact error:', error);
    sendError(res, 'Failed to update emergency contact', 500);
  }
});

// @route   PUT /api/user/health-info
// @desc    Update health information
// @access  Private
router.put('/health-info', protect, async (req, res) => {
  try {
    const { height, weight, allergies, chronicConditions } = req.body;
    
    const updates = {};
    if (height) updates.height = height;
    if (weight) updates.weight = weight;
    if (allergies) updates.allergies = allergies;
    if (chronicConditions) updates.chronicConditions = chronicConditions;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      { new: true, runValidators: true }
    ).select('-password -refreshTokens -otp -resetPasswordToken');

    res.json({
      success: true,
      message: 'Health information updated successfully',
      data: {
        height: user.height,
        weight: user.weight,
        allergies: user.allergies,
        chronicConditions: user.chronicConditions
      }
    });
  } catch (error) {
    console.error('Update health info error:', error);
    sendError(res, 'Failed to update health information', 500);
  }
});

// @route   DELETE /api/user/account
// @desc    Delete user account
// @access  Private
router.delete('/account', protect, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.user._id);

    res.json({
      success: true,
      message: 'Account deleted successfully'
    });
  } catch (error) {
    console.error('Delete account error:', error);
    sendError(res, 'Failed to delete account', 500);
  }
});

module.exports = router;
