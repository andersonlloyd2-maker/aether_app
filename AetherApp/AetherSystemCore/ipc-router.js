const { respondOffline } = require('./offline_autonomy.js');
const { detectEmotion } = require('./advanced_emotion_recognition.js');

async function route(channel, message) {
  if (channel === 'aether-message') {
    const emotion = detectEmotion(message);
    const response = respondOffline(message);
    return `[${emotion.toUpperCase()}] ${response}`;
  }
  return "Channel not recognized.";
}

module.exports = { route };