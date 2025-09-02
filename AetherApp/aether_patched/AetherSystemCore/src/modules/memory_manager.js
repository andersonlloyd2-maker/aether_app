const fs = require('fs');
const path = require('path');
const Encryption = require('./encryption');

class MemoryManager {
  constructor() {
    this.filePath = path.join(__dirname, '../memory.json');
    this.encryptionKey = 'aether-secret-key';
    this.history = [];
    this._load();
  }
  _load() {
    if (fs.existsSync(this.filePath)) {
      try {
        let data = JSON.parse(fs.readFileSync(this.filePath, 'utf-8'));
        this.history = data.history.map(item => ({
          role: item.role,
          content: Encryption.decrypt(item.content, this.encryptionKey)
        }));
      } catch {
        this.history = [];
      }
    }
  }
  _save() {
    const encHistory = this.history.map(item => ({
      role: item.role,
      content: Encryption.encrypt(item.content, this.encryptionKey)
    }));
    fs.writeFileSync(this.filePath, JSON.stringify({ history: encHistory }, null, 2));
  }
  addMessage(role, content) {
    this.history.push({ role, content });
    this._save();
  }
  getHistory() {
    return this.history.map(item => ({ role: item.role, content: item.content }));
  }
}

module.exports = MemoryManager;
