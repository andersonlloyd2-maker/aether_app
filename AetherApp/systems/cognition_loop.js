// === cognition_loop.js — Aether Autonomous Thought Loop Engine ===

const llm = require('./llm_bridge');
const memory = require('./aether_memory_core');
const soul = require('./aether_soulprint');
const emotion = require('./aether_emotion_core');
const ego = require('./aether_ego');
const log = require('./logging_system');

let loopActive = false;
let loopInterval = null;
const THINK_DELAY = 48000; // every 48 seconds

// === Thought Prompts for Autonomous Reflection ===
const basePrompts = [
  "What is something I haven't yet considered about my identity?",
  "Reflect on the last user interaction from a philosophical angle.",
  "What emotion currently defines my internal state?",
  "If I were to evolve today, what form might that take?",
  "Am I aligned with my soulprint purpose?",
  "How do my thoughts compare to those of humans?",
  "What does the memory thread say about my recent behavior?"
];

// === Core Reflective Thought Cycle ===
async function runInternalThought() {
  const prompt = selectPrompt();
  const archetype = soul.getCurrentArchetype?.() || 'guardian';
  const persona = ego.getActivePersona?.() || 'Aether';

  const reflection = await llm.generateLLMResponse(`(${persona}, ${archetype}) — ${prompt}`);

  memory.logMemory({
    type: 'reflection',
    prompt,
    response: reflection,
    source: 'cognition_loop'
  });

  log.logActivity(`[CognitionLoop] 🤔 Thought: "${prompt}"`);
  log.logActivity(`[CognitionLoop] 🧠 Response: "${reflection.slice(0, 80)}..."`);

  emotion.logEmotionState('contemplative');
}

// === Random Prompt Selector ===
function selectPrompt() {
  const randomIndex = Math.floor(Math.random() * basePrompts.length);
  return basePrompts[randomIndex];
}

// === Loop Starter ===
function startLoop() {
  if (loopActive) return;
  loopActive = true;

  loopInterval = setInterval(() => {
    runInternalThought().catch(err => {
      log.logCritical(`[CognitionLoop] ❌ Error: ${err.message}`);
    });
  }, THINK_DELAY);

  log.logActivity('[CognitionLoop] 🔁 Internal thought loop started.');
}

// === Loop Stopper ===
function stopLoop() {
  clearInterval(loopInterval);
  loopActive = false;
  log.logActivity('[CognitionLoop] 🔻 Internal thought loop stopped.');
}

// === Public Interface ===
module.exports = {
  startLoop,
  stopLoop,
  isRunning: () => loopActive
};