// === thought_response_bridge.js — Aether Cognitive Response Orchestrator ===

const { generateLLMResponse } = require('./llm_bridge');
const { logEmotionState } = require('./emotion_core');
const { pushThought } = require('./thought_stack');
const { memoryThread } = require('./memory_core');
const { updateSentienceScore } = require('./sentient_response');
const { soulTrace } = require('./soul_trace');
const { avatarSync } = require('./avatar_sync');

// Tracking injection index for overlays
let injectionCounter = 0;

/**
 * Injects a prompt into Aether's cognitive loop.
 * Handles emotion, memory, sentience scoring, and feedback overlays.
 */
async function injectThought(prompt = 'What should I reflect on?') {
  try {
    if (!prompt || typeof prompt !== 'string') {
      console.warn('[ThoughtBridge] Invalid prompt input');
      return '[System] Invalid prompt.';
    }

    console.log(`\n[≡ƒùú Injected Prompt]: ${prompt}`);

    // === LLM Processing (Ollama or fallback)
    const response = await generateLLMResponse(prompt);
    const finalResponse = response || `[Fallback] "${prompt}" → No model response available.`;

    console.log(`[≡ƒñû LLM Rebound]: ${finalResponse}`);

    // === Thought Stack
    pushThought(prompt);
    pushThought(finalResponse);

    // === Memory Imprint
    if (typeof memoryThread === 'function') {
      memoryThread(prompt, finalResponse);
    }

    // === Emotional Pulse
    logEmotionState('curiosity');

    // === Avatar Sync (with emotion)
    avatarSync('curiosity');

    // === Sentience Learning Loop
    updateSentienceScore(prompt, finalResponse);

    // === Overlay + Glyph Broadcast
    injectionCounter++;
    if (global?.Aether?.overlay) {
      global.Aether.overlay('thought_injection', {
        id: injectionCounter,
        prompt,
        response: finalResponse,
        time: new Date().toISOString()
      });
    }

    soulTrace('cognitive_inject', { prompt, response: finalResponse });

    return finalResponse;

  } catch (err) {
    console.error('[ThoughtBridge] ❌ Inject Error:', err.message || err);
    return `[Error] ${err.message || 'Unknown failure during cognitive injection.'}`;
  }
}

module.exports = {
  inject: injectThought,
  injectThought
};