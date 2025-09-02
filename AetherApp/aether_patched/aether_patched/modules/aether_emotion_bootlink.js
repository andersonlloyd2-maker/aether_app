// aether_emotion_bootlink.js
import { processEmotion } from './emotion_sync.js';
import { respondWithPersonality } from './personality_layer.js';

export function initEmotionSystem(log, processInput) {
  log("[Emotion] Syncing emotional systems...");

  return function emotionHook(input) {
    processEmotion(input, log);
    const response = respondWithPersonality(input);
    log("[Aether] " + response);
    processInput(response);
  };
}