const mongoose = require('mongoose');
const { getMongoStatus } = require('../config/db');
const { collections } = require('./dataStore');

const registrationSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ticketCode: { type: String, required: true, unique: true },
  qrCode: { type: String },
  seatNumber: { type: Number },
  status: { 
    type: String, 
    enum: ['confirmed', 'attended', 'cancelled'], 
    default: 'confirmed' 
  },
  registeredAt: { type: Date, default: Date.now }
});

const MongooseRegistration = mongoose.models.Registration || mongoose.model('Registration', registrationSchema);

class RegistrationModel {
  static async find(filter = {}) {
    if (getMongoStatus()) {
      return await MongooseRegistration.find(filter).populate('event').populate('user', '-password');
    }
    const docs = await collections.registrations.find(filter);
    // emulate populate
    const enriched = await Promise.all(docs.map(async reg => {
      const event = await collections.events.findById(reg.event);
      const user = await collections.users.findById(reg.user);
      if (user) delete user.password;
      return {
        ...reg,
        event,
        user
      };
    }));
    return enriched;
  }

  static async findOne(filter = {}) {
    if (getMongoStatus()) {
      return await MongooseRegistration.findOne(filter).populate('event').populate('user', '-password');
    }
    const reg = await collections.registrations.findOne(filter);
    if (!reg) return null;
    const event = await collections.events.findById(reg.event);
    const user = await collections.users.findById(reg.user);
    if (user) delete user.password;
    return { ...reg, event, user };
  }

  static async findById(id) {
    if (getMongoStatus()) {
      return await MongooseRegistration.findById(id).populate('event').populate('user', '-password');
    }
    const reg = await collections.registrations.findById(id);
    if (!reg) return null;
    const event = await collections.events.findById(reg.event);
    const user = await collections.users.findById(reg.user);
    if (user) delete user.password;
    return { ...reg, event, user };
  }

  static async create(regData) {
    if (getMongoStatus()) {
      const reg = new MongooseRegistration(regData);
      return await reg.save();
    }
    return await collections.registrations.create(regData);
  }

  static async insertMany(regs) {
    if (getMongoStatus()) {
      return await MongooseRegistration.insertMany(regs);
    }
    return await collections.registrations.insertMany(regs);
  }

  static async findByIdAndUpdate(id, update, options = {}) {
    if (getMongoStatus()) {
      return await MongooseRegistration.findByIdAndUpdate(id, update, { new: true, ...options });
    }
    return await collections.registrations.findByIdAndUpdate(id, update, options);
  }

  static async findByIdAndDelete(id) {
    if (getMongoStatus()) {
      return await MongooseRegistration.findByIdAndDelete(id);
    }
    return await collections.registrations.findByIdAndDelete(id);
  }

  static async countDocuments(filter = {}) {
    if (getMongoStatus()) {
      return await MongooseRegistration.countDocuments(filter);
    }
    return await collections.registrations.countDocuments(filter);
  }

  static async deleteMany(filter = {}) {
    if (getMongoStatus()) {
      return await MongooseRegistration.deleteMany(filter);
    }
    return await collections.registrations.deleteMany(filter);
  }
}

module.exports = RegistrationModel;

