const Notification = require('../models/Notification');

// Outbox simulator to inspect sent emails in development & demonstration
const sentEmailsLog = [];

const sendTransactionalEmail = async ({ to, subject, html, text, type = 'system', userId = null, eventId = null }) => {
  const emailRecord = {
    id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
    to,
    subject,
    html,
    text: text || subject,
    sentAt: new Date().toISOString(),
    status: 'delivered'
  };

  sentEmailsLog.unshift(emailRecord);
  if (sentEmailsLog.length > 50) sentEmailsLog.pop();

  console.log(`📨 [Email Service - Mocked/API] Delivered to ${to}: "${subject}"`);

  // Also create an in-app notification if userId is provided
  if (userId) {
    try {
      await Notification.create({
        recipient: userId,
        title: subject,
        message: text || subject,
        type: type,
        relatedEvent: eventId,
        read: false
      });
    } catch (e) {
      console.error('Error creating in-app notification:', e.message);
    }
  }

  return emailRecord;
};

const getRecentEmails = () => sentEmailsLog;

module.exports = { sendTransactionalEmail, getRecentEmails };

