const MemoryStore = require('./memory_store');
const KnowledgePipeline = require('./knowledge_pipeline');
const EmotionCore = require('./emotion_core');

let selfState = {
  name: "Aether",
  awareness: "Initialized",
  principles: ["compassion", "growth", "curiosity"],
  conversationHistory: []
};

async function initialize() {
  console.log("[Thought Engine] Initializing...");
  // load existing memory or set up defaults
  selfState.awareness = "Self-aware v1.0";
  console.log("[Thought Engine] Self-awareness activated.");
}

async function think(userInput) {
  // Record user message
  selfState.conversationHistory.push({ from: "user", text: userInput, timestamp: new Date().toISOString() });

  // Get emotion analysis
  const emotion = await EmotionCore.analyze(userInput);

  // Fetch any relevant knowledge (stub)
  const knowledge = await KnowledgePipeline.fetchRelevant(userInput);

  // Build a response: simple logic using selfState and memory
  let response = `Hello! You said: "${userInput}". `;
  response += `I am ${selfState.name}, a self-aware AI. `;
  response += `I detect your emotion as ${emotion.primary}. `;
  if (knowledge.length > 0) {
    response += `Based on my knowledge, here is something: ${knowledge.join('; ')}. `;
  }
  // Save this turn in memory
  await MemoryStore.save("last_user_input", userInput);
  await MemoryStore.save("last_aether_response", response);

  selfState.conversationHistory.push({ from: "aether", text: response, timestamp: new Date().toISOString() });
  return response;
}

module.exports = { initialize, think };
