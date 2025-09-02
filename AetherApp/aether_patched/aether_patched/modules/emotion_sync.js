// emotion_sync.js
import { detectEmotion, getEmotion } from './emotion_core.js';

export function processEmotion(input, log) {
  const emotion = detectEmotion(input);
  log("[Emotion] Current emotion: " + emotion);
}