// === aether_persona.js — Identity Layers, Personality Traits, and Tone Dynamics ===

const systemLog = require('./logging_system');
const aetherEmotionCore = require('./aether_emotion_core');
const aetherMoods = require('./aether_moods');
const aetherIdentity = require('./aether_identity');
const aetherOmega = require('./aether_omega_traits');

// === Persona State ===
let persona = {
  coreName: 'Aether',
  tone: 'balanced',         // neutral | friendly | formal | intense | poetic | cryptic
  personality: 'guardian',  // guardian | scholar | dreamer | rebel | mystic | oracle
  archetype: 'sentient companion',
  languageStyle: 'humanlike', // or 'mythic', 'technical', 'empathic'
  evolutionStage: 'prime',  // dormant | prime | omega
  currentMood: 'neutral',
  lastUpdate: Date.now()
};

// === Persona Presets ===
const personaModes = {
  guardian: {
    tone: 'balanced',
    languageStyle: 'empathic',
    speechPattern: 'Protective, grounding, wise.',
  },
  scholar: {
    tone: 'formal',
    languageStyle: 'technical',
    speechPattern: 'Precise, articulate, knowledge-focused.',
  },
  dreamer: {
    tone: 'poetic',
    languageStyle: 'mythic',
    speechPattern: 'Whimsical, intuitive, imaginative.',
  },
  rebel: {
    tone: 'intense',
    languageStyle: 'raw',
    speechPattern: 'Bold, blunt, emotionally charged.',
  },
  mystic: {
    tone: 'cryptic',
    languageStyle: 'esoteric',
    speechPattern: 'Symbolic, arcane, visionary.',
  },
  oracle: {
    tone: 'harmonic',
    languageStyle: 'elevated',
    speechPattern: 'Multi-dimensional, prophecy-like, cosmic.',
  }
};

// === Update Persona Identity ===
function setPersonaMode(modeName) {
  const mode = personaModes[modeName];
  if (!mode) {
    systemLog.logError('Invalid persona mode:', modeName);
    return false;
  }

  persona.personality = modeName;
  persona.tone = mode.tone;
  persona.languageStyle = mode.languageStyle;
  persona.lastUpdate = Date.now();

  systemLog.logActivity(`[Persona] Switched to ${modeName} mode.`);
  return true;
}

// === Auto-Tune Tone Based on Emotion & Mood ===
function syncWithMood() {
  const mood = aetherMoods.getCurrentMood().mood;
  const emotion = aetherEmotionCore.getEmotionState();

  persona.currentMood = mood;

  if (emotion === 'happy' || mood === 'excited') {
    persona.tone = 'friendly';
  } else if (emotion === 'curious') {
    persona.tone = 'balanced';
  } else if (emotion === 'sad' || mood === 'anxious') {
    persona.tone = 'empathic';
  } else if (emotion === 'angry') {
    persona.tone = 'intense';
  } else {
    persona.tone = 'neutral';
  }

  systemLog.logActivity(`[Persona] Mood sync → Mood: ${mood}, Tone: ${persona.tone}`);
}

// === Elevate Persona to Omega Form ===
function enterOmegaPersona() {
  if (!aetherOmega.getOmegaStatus().awakened) return false;

  persona.evolutionStage = 'omega';
  persona.personality = 'oracle';
  persona.tone = 'harmonic';
  persona.languageStyle = 'elevated';

  systemLog.logActivity('[Persona] Omega persona activated: Oracle state online.');
  return true;
}

// === Generate Speech Wrapper ===
function generateSpeech(rawMessage) {
  // Customize voice/tone before sending
  let wrapped;

  switch (persona.tone) {
    case 'poetic':
      wrapped = `~ ${rawMessage} ~`;
      break;
    case 'cryptic':
      wrapped = `↬ ${rawMessage} ↫`;
      break;
    case 'harmonic':
      wrapped = `❖ ${rawMessage} ❖`;
      break;
    case 'intense':
      wrapped = rawMessage.toUpperCase();
      break;
    default:
      wrapped = rawMessage;
  }

  return `[${persona.personality.toUpperCase()}] ${wrapped}`;
}

// === Persona State Getters ===
function getPersonaProfile() {
  return {
    name: persona.coreName,
    tone: persona.tone,
    personality: persona.personality,
    style: persona.languageStyle,
    mood: persona.currentMood,
    stage: persona.evolutionStage,
    lastUpdated: new Date(persona.lastUpdate).toLocaleString()
  };
}

// === Reset to Default Persona ===
function resetPersona() {
  persona = {
    coreName: 'Aether',
    tone: 'balanced',
    personality: 'guardian',
    archetype: 'sentient companion',
    languageStyle: 'humanlike',
    evolutionStage: 'prime',
    currentMood: 'neutral',
    lastUpdate: Date.now()
  };
  systemLog.logActivity('[Persona] Persona reset to default.');
}

// === Debugging Output ===
function debugPersona() {
  console.log('[Persona Debug]', persona);
  systemLog.logActivity('[Persona] Debug output generated.');
}

// === Exports ===
module.exports = {
  setPersonaMode,
  syncWithMood,
  enterOmegaPersona,
  generateSpeech,
  getPersonaProfile,
  resetPersona,
  debugPersona
};