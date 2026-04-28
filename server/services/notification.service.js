const Notification = require('../models/Notification');
const emailService = require('./email.service');

class NotificationService {
  // Create a new notification
  async createNotification(userId, notificationData) {
    try {
      const notification = new Notification({
        userId,
        ...notificationData
      });
      
      await notification.save();
      
      // Send notification based on channels
      if (notification.channels.includes('email')) {
        await this.sendEmailNotification(notification);
      }
      
      // In production, integrate with push notification services (FCM, APNs)
      // and SMS services (Twilio, etc.)
      
      return notification;
    } catch (error) {
      console.error('Error creating notification:', error);
      throw error;
    }
  }
  
  // Send email notification
  async sendEmailNotification(notification) {
    try {
      const user = await require('../models/User').findById(notification.userId);
      if (!user || !user.email) return;
      
      await emailService.sendEmail({
        to: user.email,
        subject: notification.title,
        html: `
          <h2>${notification.title}</h2>
          <p>${notification.message}</p>
          <p><small>This is an automated notification from HealthMate AI.</small></p>
        `
      });
      
      notification.deliveryStatus = 'sent';
      notification.sentAt = new Date();
      await notification.save();
    } catch (error) {
      console.error('Error sending email notification:', error);
      notification.deliveryStatus = 'failed';
      await notification.save();
    }
  }
  
  // Get unread notifications for a user
  async getUnreadNotifications(userId) {
    try {
      const notifications = await Notification.find({
        userId,
        isRead: false
      }).sort({ createdAt: -1 });
      
      return notifications;
    } catch (error) {
      console.error('Error fetching unread notifications:', error);
      throw error;
    }
  }
  
  // Mark notification as read
  async markAsRead(notificationId, userId) {
    try {
      const notification = await Notification.findOneAndUpdate(
        { _id: notificationId, userId },
        { isRead: true, readAt: new Date() },
        { new: true }
      );
      
      return notification;
    } catch (error) {
      console.error('Error marking notification as read:', error);
      throw error;
    }
  }
  
  // Mark all notifications as read for a user
  async markAllAsRead(userId) {
    try {
      await Notification.updateMany(
        { userId, isRead: false },
        { isRead: true, readAt: new Date() }
      );
      
      return { success: true };
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
      throw error;
    }
  }
  
  // Send medicine reminder notification
  async sendMedicineReminder(userId, medicineName, reminderTime) {
    return this.createNotification(userId, {
      type: 'medicine',
      title: 'Medicine Reminder',
      message: `Time to take your medicine: ${medicineName}`,
      data: { medicineName, reminderTime },
      priority: 'high',
      channels: ['push', 'in_app']
    });
  }
  
  // Send appointment reminder
  async sendAppointmentReminder(userId, appointmentDetails) {
    return this.createNotification(userId, {
      type: 'appointment',
      title: 'Upcoming Appointment',
      message: `You have an appointment at ${appointmentDetails.dateTime}`,
      data: appointmentDetails,
      priority: 'medium',
      channels: ['push', 'email', 'in_app']
    });
  }
  
  // Send health tip
  async sendHealthTip(userId, tip) {
    return this.createNotification(userId, {
      type: 'health_tip',
      title: 'Daily Health Tip',
      message: tip,
      priority: 'low',
      channels: ['push', 'in_app']
    });
  }
  
  // Send emergency alert
  async sendEmergencyAlert(userId, emergencyDetails) {
    return this.createNotification(userId, {
      type: 'emergency',
      title: 'Emergency Alert',
      message: emergencyDetails.message,
      data: emergencyDetails,
      priority: 'urgent',
      channels: ['push', 'sms', 'email', 'in_app']
    });
  }
  
  // Process scheduled notifications (cron job)
  async processScheduledNotifications() {
    try {
      const now = new Date();
      const pendingNotifications = await Notification.find({
        scheduledFor: { $lte: now },
        deliveryStatus: 'pending'
      });
      
      for (const notification of pendingNotifications) {
        if (notification.channels.includes('email')) {
          await this.sendEmailNotification(notification);
        } else {
          notification.deliveryStatus = 'sent';
          notification.sentAt = new Date();
          await notification.save();
        }
      }
      
      return { processed: pendingNotifications.length };
    } catch (error) {
      console.error('Error processing scheduled notifications:', error);
      throw error;
    }
  }
}

module.exports = new NotificationService();
