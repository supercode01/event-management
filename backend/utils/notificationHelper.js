const Notification = require("../models/Notification");
const {
  sendBookingConfirmationEmail,
  sendBookingStatusEmail,
} = require("./emailService");

// Create notification and optionally send email
exports.createNotification = async ({
  user,
  type,
  title,
  message,
  relatedEntity = null,
  actionUrl = "",
  sendEmail = false,
  emailData = null,
}) => {
  try {
    // Create notification
    const notification = await Notification.create({
      user,
      type,
      title,
      message,
      relatedEntity,
      actionUrl,
    });

    // Send email if requested
    if (sendEmail && emailData) {
      try {
        if (type.includes("booking")) {
          await sendBookingStatusEmail(
            emailData.email,
            emailData.name,
            type,
            emailData.bookingDetails
          );
        }
      } catch (emailError) {
        console.error("Error sending notification email:", emailError);
        // Don't fail if email fails
      }
    }

    return notification;
  } catch (error) {
    console.error("Error creating notification:", error);
    throw error;
  }
};

// Create multiple notifications
exports.createBulkNotifications = async (notifications) => {
  try {
    return await Notification.insertMany(notifications);
  } catch (error) {
    console.error("Error creating bulk notifications:", error);
    throw error;
  }
};

// Mark notification as read
exports.markAsRead = async (notificationId, userId) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: notificationId, user: userId },
      { isRead: true, readAt: Date.now() },
      { new: true }
    );
    return notification;
  } catch (error) {
    console.error("Error marking notification as read:", error);
    throw error;
  }
};

// Mark all notifications as read for a user
exports.markAllAsRead = async (userId) => {
  try {
    const result = await Notification.updateMany(
      { user: userId, isRead: false },
      { isRead: true, readAt: Date.now() }
    );
    return result;
  } catch (error) {
    console.error("Error marking all notifications as read:", error);
    throw error;
  }
};

// Delete notification
exports.deleteNotification = async (notificationId, userId) => {
  try {
    const notification = await Notification.findOneAndDelete({
      _id: notificationId,
      user: userId,
    });
    return notification;
  } catch (error) {
    console.error("Error deleting notification:", error);
    throw error;
  }
};

// Get unread count for a user
exports.getUnreadCount = async (userId) => {
  try {
    return await Notification.countDocuments({
      user: userId,
      isRead: false,
    });
  } catch (error) {
    console.error("Error getting unread count:", error);
    throw error;
  }
};

