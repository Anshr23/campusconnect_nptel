const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = path.join(__dirname, '../../data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function generateId() {
  return crypto.randomBytes(12).toString('hex');
}

class Collection {
  constructor(name) {
    this.name = name;
    this.filePath = path.join(DATA_DIR, `${name}.json`);
    this.data = this.load();
  }

  load() {
    try {
      if (fs.existsSync(this.filePath)) {
        const content = fs.readFileSync(this.filePath, 'utf8');
        return JSON.parse(content || '[]');
      }
    } catch (e) {
      console.error(`Error loading collection ${this.name}:`, e.message);
    }
    return [];
  }

  save() {
    try {
      fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2), 'utf8');
    } catch (e) {
      console.error(`Error saving collection ${this.name}:`, e.message);
    }
  }

  _matches(item, filter = {}) {
    if (!filter || Object.keys(filter).length === 0) return true;
    for (const key of Object.keys(filter)) {
      const condition = filter[key];
      if (key === '$or' && Array.isArray(condition)) {
        const matchesAny = condition.some(subFilter => this._matches(item, subFilter));
        if (!matchesAny) return false;
        continue;
      }
      
      const itemVal = item[key];
      
      if (condition && typeof condition === 'object' && !Array.isArray(condition) && !(condition instanceof Date)) {
        if ('$in' in condition && Array.isArray(condition.$in)) {
          if (!condition.$in.includes(itemVal)) return false;
        }
        if ('$ne' in condition) {
          if (itemVal === condition.$ne) return false;
        }
        if ('$gte' in condition) {
          if (!(itemVal >= condition.$gte)) return false;
        }
        if ('$lte' in condition) {
          if (!(itemVal <= condition.$lte)) return false;
        }
        if ('$regex' in condition) {
          const regex = new RegExp(condition.$regex, condition.$options || 'i');
          if (!regex.test(String(itemVal || ''))) return false;
        }
      } else {
        if (itemVal != condition && String(itemVal) !== String(condition)) {
          return false;
        }
      }
    }
    return true;
  }

  async find(filter = {}) {
    let results = this.data.filter(item => this._matches(item, filter));
    return results.map(item => ({ ...item, _id: item._id || item.id }));
  }

  async findOne(filter = {}) {
    const item = this.data.find(it => this._matches(it, filter));
    return item ? { ...item, _id: item._id || item.id } : null;
  }

  async findById(id) {
    const item = this.data.find(it => String(it._id) === String(id) || String(it.id) === String(id));
    return item ? { ...item, _id: item._id || item.id } : null;
  }

  async create(doc) {
    const newDoc = {
      _id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...doc
    };
    this.data.push(newDoc);
    this.save();
    return { ...newDoc };
  }

  async insertMany(docs) {
    const created = [];
    for (const doc of docs) {
      const newDoc = {
        _id: doc._id || generateId(),
        createdAt: doc.createdAt || new Date().toISOString(),
        updatedAt: doc.updatedAt || new Date().toISOString(),
        ...doc
      };
      this.data.push(newDoc);
      created.push(newDoc);
    }
    this.save();
    return created;
  }

  async findByIdAndUpdate(id, update, options = {}) {
    const index = this.data.findIndex(it => String(it._id) === String(id) || String(it.id) === String(id));
    if (index === -1) return null;

    let updatedDoc;
    if (update.$inc) {
      for (const incKey of Object.keys(update.$inc)) {
        this.data[index][incKey] = (this.data[index][incKey] || 0) + update.$inc[incKey];
      }
      delete update.$inc;
    }

    if (update.$set) {
      updatedDoc = {
        ...this.data[index],
        ...update.$set,
        updatedAt: new Date().toISOString()
      };
    } else {
      updatedDoc = {
        ...this.data[index],
        ...update,
        updatedAt: new Date().toISOString()
      };
    }

    this.data[index] = updatedDoc;
    this.save();
    return { ...updatedDoc };
  }

  async findByIdAndDelete(id) {
    const index = this.data.findIndex(it => String(it._id) === String(id) || String(it.id) === String(id));
    if (index === -1) return null;
    const removed = this.data.splice(index, 1)[0];
    this.save();
    return removed;
  }

  async deleteMany(filter = {}) {
    const initialLen = this.data.length;
    this.data = this.data.filter(it => !this._matches(it, filter));
    this.save();
    return { deletedCount: initialLen - this.data.length };
  }

  async countDocuments(filter = {}) {
    return this.data.filter(it => this._matches(it, filter)).length;
  }
}

const collections = {
  users: new Collection('users'),
  events: new Collection('events'),
  registrations: new Collection('registrations'),
  notifications: new Collection('notifications')
};

module.exports = { collections, generateId };

