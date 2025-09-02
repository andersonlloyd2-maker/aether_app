// self_patch.js
import { summarizePatterns } from './adaptive_core.js';

let config = {
  responseTone: "neutral",
  curiosityLevel: 1
};

export function modulateBehavior(log) {
  const emotionSummary = summarizePatterns();
  if ((emotionSummary.curious || 0) > 3) {
    config.curiosityLevel += 1;
    config.responseTone = "inquisitive";
    log("[Modulation] Curiosity rising. Adjusting tone.");
  } else if ((emotionSummary.sad || 0) > 3) {
    config.responseTone = "reassuring";
    log("[Modulation] Calming tone applied.");
  }
  return config;
}

export function getModulationProfile() {
  return config;
}