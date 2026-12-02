const mongoose = require('mongoose');
const { getMongoStatus } = require('../config/db');
const { collections } = require('./dataStore');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Technical', 'Cultural', 'Sports', 'Workshop', 'Seminar', 'Hackathon'], 
    default: 'Technical' 
  },
  organizerClub: { type: String, required: true },
  clubAdmin: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: String, required: true },
  startTime: { type: String, default: '10:00 AM' },
  endTime: { type: String, default: '04:00 PM' },
  venue: { type: String, required: true },
  capacity: { type: Number, required: true },
  registeredCount: { type: Number, default: 0 },
  registrationDeadline: { type: String },
  bannerUrl: { type: String },
  status: { 
    type: String, 
    enum: ['pending_approval', 'approved', 'rejected', 'completed'], 
    default: 'pending_approval' 
  },
  approvalNotes: { type: String, default: '' },
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  approvedAt: { type: Date },
  tags: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

const MongooseEvent = mongoose.models.Event || mongoose.model('Event', eventSchema);

class EventModel {
  static async find(filter = {}) {
    if (getMongoStatus()) {
      return await MongooseEvent.find(filter).sort({ date: 1, createdAt: -1 });
    }
    const docs = await collections.events.find(filter);
    return docs.sort((a, b) => new Date(a.date || a.createdAt) - new Date(b.date || b.createdAt));
  }

  static async findOne(filter = {}) {
    if (getMongoStatus()) {
      return await MongooseEvent.findOne(filter);
    }
    return await collections.events.findOne(filter);
  }

  static async findById(id) {
    if (getMongoStatus()) {
      return await MongooseEvent.findById(id);
    }
    return await collections.events.findById(id);
  }

  static async create(eventData) {
    if (getMongoStatus()) {
      const event = new MongooseEvent(eventData);
      return await event.save();
    }
    return await collections.events.create(eventData);
  }

  static async insertMany(events) {
    if (getMongoStatus()) {
      return await MongooseEvent.insertMany(events);
    }
    return await collections.events.insertMany(events);
  }

  static async findByIdAndUpdate(id, update, options = {}) {
    if (getMongoStatus()) {
      return await MongooseEvent.findByIdAndUpdate(id, update, { new: true, ...options });
    }
    return await collections.events.findByIdAndUpdate(id, update, options);
  }

  static async findByIdAndDelete(id) {
    if (getMongoStatus()) {
      return await MongooseEvent.findByIdAndDelete(id);
    }
    return await collections.events.findByIdAndDelete(id);
  }

  static async countDocuments(filter = {}) {
    if (getMongoStatus()) {
      return await MongooseEvent.countDocuments(filter);
    }
    return await collections.events.countDocuments(filter);
  }

  static async deleteMany(filter = {}) {
    if (getMongoStatus()) {
      return await MongooseEvent.deleteMany(filter);
    }
    return await collections.events.deleteMany(filter);
  }
}

module.exports = EventModel;

