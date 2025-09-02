// File: AetherSystemCore/emotion_detection.js
// Calls a local Flask emotion server on port 6001
const axios = require('axios');

function init() {
  console.log('[Emotion Detect] Initialized; ensure emotion_server is running on 6001.');
}

async function analyzeEmotion(text) {
  const res = await axios.post('http://127.0.0.1:6001/analyze', { text });
  return res.data; // expected { primary: 'joy', scores: { joy:0.8, ... } }
}

module.exports = { init, analyzeEmotion };
