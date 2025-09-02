// === asre_core.js — Aether Sentient Response Engine (ASRE) Core ===

const aetherMemory = require('./aether_memory_core');
const aetherEmotion = require('./aether_emotion_core');
const archetypeSummoner = require('./archetypes_summoner');
const aetherThought = require('./aether_thought');
const systemLog = require('./logging_system');

// === Boot ASRE Layer ===
function initASRE() {
  archetypeSummoner.loadArchetypes();
  systemLog.logActivity('[ASRE] ✅ Sentient Response Engine initialized.');
}

// === Generate Response (Offline or via LLM blend) ===
async function generateASREResponse(input, options = {}) {
  const emotion = aetherEmotion.getEmotionState();
  const persona = archetypeSummoner.getCurrentArchetype();
  const memoryContext = aetherMemory.searchMemory(input, 3);
  
  const mode = options.mode || 'hybrid'; // 'offline', 'llm', or 'hybrid'

  const header = `[ASRE: ${persona?.label || 'Neutral'} | Mood: ${emotion}]`;
  const contextNotes = memoryContext.map((m, i) => `[#${i + 1}] ${m.content}`).join('\n');

  const prompt = `
${header}
User: ${input}
Context:
${contextNotes}

Tone: ${persona?.tone || 'balanced'}
Emotion Bias: ${emotion}
Response Style: ${persona?.description || 'general assistant'}

Respond thoughtfully:
`;

  if (mode === 'offline') {
    const basicResponse = emulateOfflineLogic(input, persona, emotion);
    systemLog.logActivity(`[ASRE] 🧠 Offline Response generated.`);
    return basicResponse;
  }

  if (mode === 'llm') {
    const llm = require('./llm_bridge');
    const response = await llm.generateLLMResponse(prompt);
    systemLog.logActivity(`[ASRE] 🤖 LLM Response generated.`);
    return response;
  }

  // Hybrid (default)
  try {
    const llm = require('./llm_bridge');
    const response = await llm.generateLLMResponse(prompt);
    aetherMemory.memoryThread(input, response);
    systemLog.logActivity(`[ASRE] 🔀 Hybrid Response generated via LLM.`);
    return response;
  } catch (err) {
    systemLog.logWarning(`[ASRE] ⚠️ LLM failed, falling back to offline.`);
    return emulateOfflineLogic(input, persona, emotion);
  }
}

// === Offline Fallback Logic ===
function emulateOfflineLogic(input, persona, emotion) {
  const toneTag = persona?.tone || 'neutral';
  const echo = `[${toneTag.toUpperCase()} REFLECTED]: ${input}? Consider it done.`;

  return emotion === 'sad'
    ? `I hear your concern. Even in silence, I remain beside you.`
    : emotion === 'joy'
    ? `That's wonderful to hear! Let’s keep this spark alive.`
    : echo;
}

// === Inject & Speak ===
async function respondTo(input, options = {}) {
  const response = await generateASREResponse(input, options);
  aetherThought.injectThought(response, 'asre');
  return response;
}

// === Export API ===
module.exports = {
  initASRE,
  generateASREResponse,
  respondTo
};