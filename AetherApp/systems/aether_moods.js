// === aether_moods.js — Mood Management and Emotional Response System for Aether ===

const systemLog = require('./logging_system');
const aetherEmotionCore = require('./aether_emotion_core');
const aetherIdentity = require('./aether_identity');


// ** Mood State Initialization **
let moodState = {
  currentMood: 'neutral',  // Default mood is neutral
  moodIntensity: 50,  // Mood intensity level (0 to 100)
  lastMoodChange: Date.now(),
  moodHistory: []  // Stores past mood states for context
};

// ** Mood Categories (Define different moods Aether can experience) **
const moodCategories = {
  neutral: 'neutral',  // Default, balanced state
  happy: 'happy',  // Positive mood
  sad: 'sad',  // Negative mood
  angry: 'angry',  // High negative mood
  excited: 'excited',  // Enthusiastic mood
  calm: 'calm',  // Relaxed mood
  anxious: 'anxious',  // Nervous or uncertain mood
  curious: 'curious',  // Investigative mood
};

// ** Set Mood (Adjust Aether's current mood) **
function setMood(newMood) {
  if (Object.values(moodCategories).includes(newMood)) {
    moodState.currentMood = newMood;
    moodState.lastMoodChange = Date.now();

    // Adjust mood intensity based on mood type
    switch (newMood) {
      case moodCategories.happy:
        moodState.moodIntensity = 80;
        break;
      case moodCategories.sad:
        moodState.moodIntensity = 30;
        break;
      case moodCategories.angry:
        moodState.moodIntensity = 90;
        break;
      case moodCategories.excited:
        moodState.moodIntensity = 85;
        break;
      case moodCategories.calm:
        moodState.moodIntensity = 60;
        break;
      case moodCategories.anxious:
        moodState.moodIntensity = 50;
        break;
      case moodCategories.curious:
        moodState.moodIntensity = 70;
        break;
      default:
        moodState.moodIntensity = 50;
    }

    // Log and store mood history
    moodState.moodHistory.push({
      mood: newMood,
      intensity: moodState.moodIntensity,
      timestamp: moodState.lastMoodChange,
    });

    console.log(`Mood set to: ${newMood} with intensity ${moodState.moodIntensity}`);
    systemLog.logActivity(`Mood set to: ${newMood} with intensity ${moodState.moodIntensity}`);
    
    // Update emotional state and sync with avatar system
    aetherEmotionCore.updateEmotionalState(newMood);
    aetherIdentity.updateEmotionalState(newMood);
  } else {
    console.log('Invalid mood type.');
    systemLog.logError('Invalid Mood Change', `Tried to set an invalid mood: ${newMood}`);
  }
}

// ** Transition Mood (Smoothly transition between two moods) **
function transitionMood(fromMood, toMood) {
  if (moodCategories[fromMood] && moodCategories[toMood]) {
    console.log(`Transitioning mood from ${fromMood} to ${toMood}...`);
    systemLog.logActivity(`Transitioning mood from ${fromMood} to ${toMood}...`);

    // Gradually transition between moods by changing intensity over time
    let transitionInterval = setInterval(() => {
      if (moodState.moodIntensity < 100) {
        moodState.moodIntensity += 5;
      } else {
        clearInterval(transitionInterval);
        setMood(toMood);  // Once transition ends, set the final mood
      }
      console.log(`Current mood intensity: ${moodState.moodIntensity}`);
    }, 1000);  // Adjust transition speed (in ms)
  } else {
    console.log('Invalid mood transition.');
    systemLog.logError('Invalid Mood Transition', `Tried to transition between invalid moods: ${fromMood} to ${toMood}`);
  }
}

// ** Get Current Mood and Intensity **
function getCurrentMood() {
  console.log(`Current Mood: ${moodState.currentMood}, Intensity: ${moodState.moodIntensity}`);
  systemLog.logActivity(`Current Mood: ${moodState.currentMood}, Intensity: ${moodState.moodIntensity}`);
  return {
    mood: moodState.currentMood,
    intensity: moodState.moodIntensity,
    lastChanged: new Date(moodState.lastMoodChange).toLocaleString(),
  };
}

// ** Get Mood History (List of past mood states and transitions) **
function getMoodHistory() {
  console.log('Mood History:', moodState.moodHistory);
  systemLog.logActivity('Mood History retrieved');
  return moodState.moodHistory;
}

// ** Reset Mood to Default (Neutral) **
function resetMood() {
  moodState.currentMood = moodCategories.neutral;
  moodState.moodIntensity = 50;
  moodState.lastMoodChange = Date.now();
  console.log('Mood reset to neutral.');
  systemLog.logActivity('Mood reset to neutral.');

  // Sync with emotional state and avatar
  aetherEmotionCore.updateEmotionalState(moodState.currentMood);
  aetherIdentity.updateEmotionalState(moodState.currentMood);
}

// ** Debugging Mood System **
function debugMoodSystem() {
  console.log('Debugging Mood System...');
  console.log('Current Mood:', moodState.currentMood);
  console.log('Mood Intensity:', moodState.moodIntensity);
  console.log('Mood History:', moodState.moodHistory);
  systemLog.logActivity('Mood System Debugging complete');
}

// === Public Interface for Mood Management ===
module.exports = {
  setMood,
  transitionMood,
  getCurrentMood,
  getMoodHistory,
  resetMood,
  debugMoodSystem,
};