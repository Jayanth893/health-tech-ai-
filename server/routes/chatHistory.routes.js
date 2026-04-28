const express = require('express');
const router = express.Router();
const ChatHistory = require('../models/ChatHistory');
const { protect } = require('../middleware/auth.middleware');

// @route   POST /api/chat
// @desc    Create a new chat session
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { sessionId, title, category, tags } = req.body;
    
    const newChat = new ChatHistory({
      userId: req.user.id,
      sessionId: sessionId || Date.now().toString(),
      title,
      category,
      tags,
      messages: []
    });
    
    await newChat.save();
    
    res.status(201).json({
      success: true,
      message: 'Chat session created successfully',
      data: newChat
    });
  } catch (error) {
    console.error('Error creating chat session:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating chat session',
      error: error.message
    });
  }
});

// @route   GET /api/chat
// @desc    Get all chat sessions for a user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { page = 1, limit = 20, category, isArchived } = req.query;
    
    const query = { userId: req.user.id };
    if (category) {
      query.category = category;
    }
    if (isArchived !== undefined) {
      query.isArchived = isArchived === 'true';
    }
    
    const chats = await ChatHistory.find(query)
      .sort({ lastMessageAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();
    
    const count = await ChatHistory.countDocuments(query);
    
    res.status(200).json({
      success: true,
      data: chats,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: count,
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching chat sessions:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching chat sessions',
      error: error.message
    });
  }
});

// @route   GET /api/chat/:sessionId
// @desc    Get a specific chat session by sessionId
// @access  Private
router.get('/:sessionId', protect, async (req, res) => {
  try {
    const chat = await ChatHistory.findOne({
      sessionId: req.params.sessionId,
      userId: req.user.id
    });
    
    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat session not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: chat
    });
  } catch (error) {
    console.error('Error fetching chat session:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching chat session',
      error: error.message
    });
  }
});

// @route   POST /api/chat/:sessionId/message
// @desc    Add a message to a chat session
// @access  Private
router.post('/:sessionId/message', protect, async (req, res) => {
  try {
    const { role, content, metadata } = req.body;
    
    const chat = await ChatHistory.findOne({
      sessionId: req.params.sessionId,
      userId: req.user.id
    });
    
    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat session not found'
      });
    }
    
    chat.messages.push({
      role,
      content,
      timestamp: new Date(),
      metadata
    });
    
    await chat.save();
    
    res.status(200).json({
      success: true,
      message: 'Message added successfully',
      data: chat
    });
  } catch (error) {
    console.error('Error adding message:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding message',
      error: error.message
    });
  }
});

// @route   PUT /api/chat/:sessionId
// @desc    Update a chat session (title, category, archive status)
// @access  Private
router.put('/:sessionId', protect, async (req, res) => {
  try {
    const { title, category, tags, isArchived } = req.body;
    
    const chat = await ChatHistory.findOneAndUpdate(
      { sessionId: req.params.sessionId, userId: req.user.id },
      { title, category, tags, isArchived },
      { new: true, runValidators: true }
    );
    
    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat session not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Chat session updated successfully',
      data: chat
    });
  } catch (error) {
    console.error('Error updating chat session:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating chat session',
      error: error.message
    });
  }
});

// @route   DELETE /api/chat/:sessionId
// @desc    Delete a chat session
// @access  Private
router.delete('/:sessionId', protect, async (req, res) => {
  try {
    const chat = await ChatHistory.findOneAndDelete({
      sessionId: req.params.sessionId,
      userId: req.user.id
    });
    
    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat session not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Chat session deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting chat session:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting chat session',
      error: error.message
    });
  }
});

// @route   DELETE /api/chat/:sessionId/message/:messageIndex
// @desc    Delete a specific message from a chat session
// @access  Private
router.delete('/:sessionId/message/:messageIndex', protect, async (req, res) => {
  try {
    const chat = await ChatHistory.findOne({
      sessionId: req.params.sessionId,
      userId: req.user.id
    });
    
    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat session not found'
      });
    }
    
    const messageIndex = parseInt(req.params.messageIndex);
    if (messageIndex < 0 || messageIndex >= chat.messages.length) {
      return res.status(400).json({
        success: false,
        message: 'Invalid message index'
      });
    }
    
    chat.messages.splice(messageIndex, 1);
    await chat.save();
    
    res.status(200).json({
      success: true,
      message: 'Message deleted successfully',
      data: chat
    });
  } catch (error) {
    console.error('Error deleting message:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting message',
      error: error.message
    });
  }
});

module.exports = router;
