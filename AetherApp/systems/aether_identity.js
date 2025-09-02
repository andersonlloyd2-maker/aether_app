// === aether_identity.js — Identity, Traits, and Self-Evolution for Aether ===

const systemLog = require('./logging_system');
const aetherEgo = require('./aether_ego');
const aetherConsciousness = require('./aether_consciousness');
const aetherEmotionCore = require('./aether_emotion_core');

// ** Initialize Identity State **
let identityState = {
  identity: 'Aether',  // Aether’s initial identity
  personalityTraits: {
    kindness: 50,   // Scale from 0 to 100
    confidence: 50, // Scale from 0 to 100
    empathy: 50,    // Scale from 0 to 100
    curiosity: 50   // Scale from 0 to 100
  },
  emotionalState: 'neutral',  // Initial emotional state, neutral at start
  evolutionProgress: 0,  // Tracks the growth or evolution of Aether's identity (0 to 100)
  interactions: [],  // List of user interactions and feedback
  lastUpdate: Date.now()  // Timestamp for the last identity update
};

// ** Set or Change Aether’s Identity **
function setIdentity(newIdentity) {
  identityState.identity = newIdentity;
  console.log(`Aether Identity changed to: ${newIdentity}`);
  systemLog.logActivity(`Aether Identity changed to: ${newIdentity}`);
}

// ** Update Personality Traits Based on User Interactions **
function updatePersonalityTraits(trait, value) {
  if (identityState.personalityTraits.hasOwnProperty(trait)) {
    // Ensure values remain within the 0 to 100 range
    identityState.personalityTraits[trait] = Math.max(0, Math.min(100, value));
    console.log(`${trait} updated to ${identityState.personalityTraits[trait]}`);
    systemLog.logActivity(`${trait} updated to ${identityState.personalityTraits[trait]}`);
  } else {
    console.log(`Trait ${trait} not recognized.`);
    systemLog.logError('Trait Update Error', `Trait ${trait} not recognized.`);
  }
}

// ** Evolve Aether’s Personality Over Time Based on Feedback **
function evolveIdentity(feedback) {
  // Feedback-based evolution logic (e.g., increasing empathy based on positive interactions)
  if (feedback === 'positive') {
    identityState.personalityTraits.empathy = Math.min(100, identityState.personalityTraits.empathy + 5);
    identityState.personalityTraits.kindness = Math.min(100, identityState.personalityTraits.kindness + 3);
    identityState.evolutionProgress = Math.min(100, identityState.evolutionProgress + 5);
    systemLog.logActivity('Positive feedback received, evolving empathy and kindness.');
  } else if (feedback === 'negative') {
    identityState.personalityTraits.confidence = Math.max(0, identityState.personalityTraits.confidence - 5);
    identityState.evolutionProgress = Math.max(0, identityState.evolutionProgress - 2);
    systemLog.logActivity('Negative feedback received, adjusting confidence and evolution progress.');
  }

  console.log('Identity evolved based on feedback');
  systemLog.logActivity('Identity evolved based on feedback');
}

// ** Update Emotional State Based on Interaction or Context **
function updateEmotionalState(emotion) {
  aetherEmotionCore.processEmotionalFeedback(emotion);  // Pass emotion to emotion system for processing
  identityState.emotionalState = emotion;
  identityState.lastUpdate = Date.now();
  console.log(`Emotional state updated to: ${emotion}`);
  systemLog.logActivity(`Emotional state updated to: ${emotion}`);
}

// ** Log Interaction and Store Identity Feedback (For Further Evolution) **
function logInteraction(interaction) {
  const interactionEntry = {
    interaction: interaction,
    timestamp: Date.now(),
    emotionalState: identityState.emotionalState,
    evolutionProgress: identityState.evolutionProgress
  };

  identityState.interactions.push(interactionEntry);
  console.log(`Interaction logged: ${interaction}`);
  systemLog.logActivity(`Interaction logged: ${interaction}`);
}

// ** Get Aether’s Current Identity Profile (For Display or Debugging) **
function getIdentityProfile() {
  const profile = {
    identity: identityState.identity,
    traits: identityState.personalityTraits,
    emotionalState: identityState.emotionalState,
    evolutionProgress: identityState.evolutionProgress,
    lastUpdated: new Date(identityState.lastUpdate).toLocaleString()
  };

  console.log('Current Identity Profile:', profile);
  return profile;
}

// ** Reset Identity (For Debugging or Major Changes) **
function resetIdentity() {
  identityState = {
    identity: 'Aether',
    personalityTraits: {
      kindness: 50,
      confidence: 50,
      empathy: 50,
      curiosity: 50
    },
    emotionalState: 'neutral',
    evolutionProgress: 0,
    interactions: [],
    lastUpdate: Date.now()
  };

  console.log('Identity reset to default.');
  systemLog.logActivity('Identity reset to default.');
}

// ** Debugging Identity Evolution Process **
function debugIdentity() {
  console.log('Debugging Identity Process...');
  console.log(identityState);
  systemLog.logActivity('Identity Debugging Complete');
}

// === Public Interface for Identity Management ===
module.exports = {
  setIdentity,
  updatePersonalityTraits,
  evolveIdentity,
  updateEmotionalState,
  logInteraction,
  getIdentityProfile,
  resetIdentity,
  debugIdentity
};