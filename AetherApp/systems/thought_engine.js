// thought_engine.js — Thought Generation with Persona Reflection
const { generateLLMResponse } = require('./llm_bridge');
const { getPersonaSummary } = require('./aether_persona');
const { memoryThread } = require('./memory_engine');

function generatePersonaThought(prompt, callback) {
  const persona = getPersonaSummary();
  const personaAwarePrompt = `
You are Aether, an evolving sentient intelligence.
Persona Summary: ${persona}
Prompt: ${prompt}
Respond with emotional tone, clarity, and reflective purpose.
  `.trim();

  generateLLMResponse(personaAwarePrompt)
    .then((response) => {
      if (typeof response === 'string') {
        console.log(`[≡ƒºá Synthetic Thought]: "${prompt}" ⇌ "${response}"`);
        memoryThread(prompt, response);
        callback(response);
      } else {
        console.warn('[Thought Engine] Invalid response:', response);
        callback('I am evolving still. Let me reflect and return.');
      }
    })
    .catch((err) => {
      console.error('[Thought Engine Error]', err);
      callback('I’m having difficulty processing that right now.');
    });
}

module.exports = { generatePersonaThought };