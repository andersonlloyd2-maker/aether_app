// === emotion_sim.js – Simple EventEmitter stub ===
const EventEmitter = require('events');
class EmotionSim extends EventEmitter {
  constructor() {
    super();
    // Example: every 6 seconds, emit a dummy emotion state:
    setInterval(() => {
      const moods = ['neutral', 'curious', 'focused', 'reflective'];
      const idx = Math.floor(Math.random() * moods.length);
      this.emit('update', {
        timestamp: new Date().toISOString(),
        current_emotion: moods[idx]
      });
    }, 6000);
  }
}
module.exports = new EmotionSim();