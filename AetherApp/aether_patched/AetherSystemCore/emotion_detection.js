// File: AetherSystemCore/emotion_detection.js
const nlp = require('compromise');
const sentiment = require('compromise-sentiment');

nlp.extend(sentiment);

const EMO_LEXICON = {
  joy: ['happy', 'joy', 'delight', 'glad', 'smile'],
  sadness: ['sad', 'unhappy', 'sorrow', 'gloom', 'cry'],
  anger: ['angry', 'mad', 'furious', 'rage'],
  fear: ['fear', 'scared', 'terrified', 'afraid'],
  surprise: ['surprise', 'astonish', 'amaze']
};

function detectBasicEmotions(text) {
  const words = text.toLowerCase().split(/\s+/);
  const counts = { joy: 0, sadness: 0, anger: 0, fear: 0, surprise: 0 };
  words.forEach((w) => {
    for (const emo in EMO_LEXICON) {
      if (EMO_LEXICON[emo].includes(w)) {
        counts[emo]++;
      }
    }
  });
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  return { ...counts, primary: top[1] > 0 ? top[0] : 'neutral' };
}

module.exports = {
  init: () => {
    console.log('[Emotion Core] Initialized extended sentiment.');
  },
  analyze: (text) => {
    const doc = nlp(text);
    const sentimentResult = doc.sentiment();
    const lexiconResult = detectBasicEmotions(text);
    return {
      sentiment: sentimentResult,
      detectedEmotions: lexiconResult
    };
  }
};
