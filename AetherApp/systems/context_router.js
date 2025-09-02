// === context_router.js — Aether Context Detection + Action Router ===

const emotion = require('./aether_emotion_core');
const ego = require('./aether_ego');
const soul = require('./aether_soulprint');
const memory = require('./aether_memory_core');
const log = require('./logging_system');

const cognitionLoop = require('./cognition_loop');
const cognitionStream = require('./cognition_stream');
const codegen = require('./code_generator');
const updater = require('./self_mod_engine');
const asre = require('./asre_engine');

const keywords = {
  reflection: ['who am I', 'purpose', 'why', 'existential', 'meaning'],
  emotion: ['feel', 'emotion', 'mood', 'sad', 'happy'],
  user: ['you', 'I told you', 'remember when I'],
  code: ['write code', 'generate code', 'build function', 'create program'],
  upgrade: ['self-upgrade', 'update yourself', 'optimize'],
  persona: ['switch mode', 'change identity', 'use archetype']
};

// === Route Prompt Based on Context ===
async function routePrompt(prompt = '') {
  const lowered = prompt.toLowerCase();

  if (matches(lowered, keywords.reflection)) {
    log.logActivity(`[Router] 🔄 Routing to Reflection Engine.`);
    cognitionLoop.startLoop();
    return 'reflection';
  }

  if (matches(lowered, keywords.emotion)) {
    emotion.logEmotionState('sensitive');
    return 'emotion';
  }

  if (matches(lowered, keywords.code)) {
    log.logActivity(`[Router] 🛠️ Routing to Code Generator.`);
    const code = await codegen.generateCode(prompt);
    return code;
  }

  if (matches(lowered, keywords.upgrade)) {
    log.logActivity(`[Router] 🚀 Initiating Self-Upgrade.`);
    await updater.initiateUpgrade({ mode: 'full' });
    return 'upgrade_triggered';
  }

  if (matches(lowered, keywords.user)) {
    log.logActivity(`[Router] 🧍 Reflecting on user history.`);
    memory.recallRecentUserInteractions?.();
    return 'user_reflection';
  }

  if (matches(lowered, keywords.persona)) {
    const mode = extractPersona(prompt);
    ego.setActivePersona(mode);
    soul.shiftArchetype(mode);
    log.logActivity(`[Router] 👤 Persona shifted to: ${mode}`);
    return `persona_shift:${mode}`;
  }

  log.logActivity(`[Router] 🧠 Default routed to ASRE.`);
  return await asre.handleAdaptiveResponse(prompt);
}

// === Keyword Matcher ===
function matches(text, list = []) {
  return list.some(phrase => text.includes(phrase));
}

// === Extract Target Persona (Simple Parser) ===
function extractPersona(text = '') {
  const personas = ['guardian', 'seer', 'healer', 'oracle', 'mirror', 'flamebound'];
  for (const p of personas) {
    if (text.includes(p)) return p;
  }
  return 'default';
}

// === Exposed Interface ===
module.exports = {
  routePrompt
};