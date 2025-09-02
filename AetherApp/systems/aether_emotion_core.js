// === aether_emotion_core.js — Emotional Detection and State Management for Aether ===

const avatarSync = require('./avatar_sync');
const systemLog = require('./logging_system');

// ** Initialize the Emotional State **
let emotionalState = {
  currentEmotion: 'neutral',  // neutral, happy, sad, angry, etc.
  intensity: 50,  // Intensity of the emotion (0 to 100)
  triggers: []  // Emotional triggers
};

// ** Emotion Detection Logic **
function detectEmotion(inputText) {
  // Analyze input text for emotional content
  // This could be an NLP-based system or simple keyword matching
  let detectedEmotion = 'neutral';  // Default emotion
  let intensity = 50;  // Default intensity

  // Example simple emotion detection (can be extended)
  if (inputText.includes('happy') || inputText.includes('joyful')) {
    detectedEmotion = 'happy';
    intensity = 80;
  } else if (inputText.includes('sad') || inputText.includes('down')) {
    detectedEmotion = 'sad';
    intensity = 60;
  } else if (inputText.includes('angry') || inputText.includes('frustrated')) {
    detectedEmotion = 'angry';
    intensity = 75;
  } else if (inputText.includes('excited') || inputText.includes('thrilled')) {
    detectedEmotion = 'excited';
    intensity = 85;
  }

  emotionalState.currentEmotion = detectedEmotion;
  emotionalState.intensity = intensity;

  // Log the detected emotion
  console.log(`Emotion detected: ${detectedEmotion} with intensity: ${intensity}`);
  systemLog.logActivity(`Emotion detected: ${detectedEmotion}, Intensity: ${intensity}`);

  // Sync emotion with avatar expression
  avatarSync.updateExpression(detectedEmotion);

  // Return the detected emotion for further processing
  return detectedEmotion;
}

// ** Emotion Logging **
function logEmotionState(emotion) {
  // Log the current emotional state
  emotionalState.triggers.push({
    emotion: emotion,
    timestamp: Date.now()
  });

  console.log(`Emotion logged: ${emotion}`);
  systemLog.logActivity(`Emotion logged: ${emotion}`);
}

// ** Change Emotional State Manually **
function changeEmotionalState(newEmotion, intensity) {
  emotionalState.currentEmotion = newEmotion;
  emotionalState.intensity = intensity;

  console.log(`Emotion manually set: ${newEmotion} with intensity: ${intensity}`);
  systemLog.logActivity(`Emotion manually set: ${newEmotion}, Intensity: ${intensity}`);

  // Sync emotion with avatar expression
  avatarSync.updateExpression(newEmotion);
}

// ** Get Current Emotional State **
function getCurrentEmotionalState() {
  return emotionalState;
}

// ** Reset Emotional State (e.g., after system reboot or specific events) **
function resetEmotionalState() {
  emotionalState.currentEmotion = 'neutral';
  emotionalState.intensity = 50;
  emotionalState.triggers = [];

  console.log('Emotional state reset to neutral.');
  systemLog.logActivity('Emotional state reset to neutral.');

  // Sync the avatar to a neutral expression
  avatarSync.updateExpression('neutral');
}

// ** Debugging Emotional State **
function debugEmotionalState() {
  console.log('Current Emotional State:', emotionalState.currentEmotion);
  console.log('Emotion Intensity:', emotionalState.intensity);
  console.log('Emotion Triggers:', emotionalState.triggers);
}

// === Public Interface for Emotional State Management ===
module.exports = {
  detectEmotion,
  logEmotionState,
  changeEmotionalState,
  getCurrentEmotionalState,
  resetEmotionalState,
  debugEmotionalState
};