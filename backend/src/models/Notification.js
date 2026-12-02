const mongoose = require('mongoose');
const { getMongoStatus } = require('../config/db');
const { collections } = require('./dataStore');

const notificationSchema = new mongoose.Schema({
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['registration', 'approval', 'rejection', 'system', 'reminder'], 
    default: 'system' 
  },
  read: { type: Boolean, default: false },
  relatedEvent: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
  createdAt: { type: Date, default: Date.now }
});

const MongooseNotification = mongoose.models.Notification || mongoose.model('Notification', notificationSchema);

class NotificationModel {
  static async find(filter = {}) {
    if (getMongoStatus()) {
      return await MongooseNotification.find(filter).sort({ createdAt: -1 });
    }
    const docs = await collections.notifications.find(filter);
    return docs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  static async findById(id) {
    if (getMongoStatus()) {
      return await MongooseNotification.findById(id);
    }
    return await collections.notifications.findById(id);
  }

  static async create(notifData) {
    if (getMongoStatus()) {
      const notif = new MongooseNotification(notifData);
      return await notif.save();
    }
    return await collections.notifications.create(notifData);
  }

  static async insertMany(notifs) {
    if (getMongoStatus()) {
      return await MongooseNotification.insertMany(notifs);
    }
    return await collections.notifications.insertMany(notifs);
  }

  static async findByIdAndUpdate(id, update, options = {}) {
    if (getMongoStatus()) {
      return await MongooseNotification.findByIdAndUpdate(id, update, { new: true, ...options });
    }
    return await collections.notifications.findByIdAndUpdate(id, update, options);
  }

  static async countDocuments(filter = {}) {
    if (getMongoStatus()) {
      return await MongooseNotification.countDocuments(filter);
    }
    return await collections.notifications.countDocuments(filter);
  }

  static async deleteMany(filter = {}) {
    if (getMongoStatus()) {
      return await MongooseNotification.deleteMany(filter);
    }
    return await collections.notifications.deleteMany(filter);
  }
}

module.exports = NotificationModel;

