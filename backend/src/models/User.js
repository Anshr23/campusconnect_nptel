const mongoose = require('mongoose');
const { getMongoStatus } = require('../config/db');
const { collections } = require('./dataStore');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['student', 'club_admin', 'faculty', 'admin'], 
    default: 'student' 
  },
  department: { type: String, default: 'CSE' },
  studentId: { type: String },
  clubName: { type: String },
  avatar: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const MongooseUser = mongoose.models.User || mongoose.model('User', userSchema);

class UserModel {
  static async find(filter = {}) {
    if (getMongoStatus()) {
      return await MongooseUser.find(filter).select('-password');
    }
    const docs = await collections.users.find(filter);
    return docs.map(d => {
      const copy = { ...d };
      delete copy.password;
      return copy;
    });
  }

  static async findOne(filter = {}) {
    if (getMongoStatus()) {
      return await MongooseUser.findOne(filter);
    }
    return await collections.users.findOne(filter);
  }

  static async findById(id) {
    if (getMongoStatus()) {
      return await MongooseUser.findById(id).select('-password');
    }
    const doc = await collections.users.findById(id);
    if (doc) {
      const copy = { ...doc };
      delete copy.password;
      return copy;
    }
    return null;
  }

  static async findByIdWithPassword(id) {
    if (getMongoStatus()) {
      return await MongooseUser.findById(id);
    }
    return await collections.users.findById(id);
  }

  static async create(userData) {
    if (getMongoStatus()) {
      const user = new MongooseUser(userData);
      return await user.save();
    }
    return await collections.users.create(userData);
  }

  static async insertMany(users) {
    if (getMongoStatus()) {
      return await MongooseUser.insertMany(users);
    }
    return await collections.users.insertMany(users);
  }

  static async countDocuments(filter = {}) {
    if (getMongoStatus()) {
      return await MongooseUser.countDocuments(filter);
    }
    return await collections.users.countDocuments(filter);
  }

  static async deleteMany(filter = {}) {
    if (getMongoStatus()) {
      return await MongooseUser.deleteMany(filter);
    }
    return await collections.users.deleteMany(filter);
  }
}

module.exports = UserModel;

