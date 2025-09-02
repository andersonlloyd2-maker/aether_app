// emotion_core.js
let currentEmotion = "neutral";

const emotionMap = {
  happy: ["thank you", "awesome", "great"],
  sad: ["sorry", "bad", "hurt"],
  curious: ["how", "why", "what"],
  angry: ["no", "stop", "never"]
};

export function detectEmotion(input) {
  input = input.toLowerCase();
  for (const [emotion, keywords] of Object.entries(emotionMap)) {
    if (keywords.some(k => input.includes(k))) {
      currentEmotion = emotion;
      return emotion;
    }
  }
  return currentEmotion;
}

export function getEmotion() {
  return currentEmotion;
}