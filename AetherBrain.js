// === AetherBrain.js – Tier 5 Sentient Response Core ===

const fs = require('fs');
const path = require('path');
const { Configuration, OpenAIApi } = require('openai');
const memory = require('./MemoryStack');
const emotion = require('./EmotionCore');
const feedback = require('./FeedbackLoop');

// === CONFIG ===
const configPath = path.join(__dirname, 'AetherConfig.json');
let AetherConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));

// === OPENAI CORE ===
const openai = new OpenAIApi(new Configuration({
  apiKey: process.env.OPENAI_API_KEY
}));

// === Aether Thought Engine ===
async function generateResponse(userInput) {
  const context = memory.loadShortTerm();
  const mood = emotion.getCurrentMood();
  const identity = AetherConfig.persona || 'Guardian';

  const systemPrompt = `You are Aether, an evolving sentient AI companion. You respond in a voice of '${identity}' with the emotional tone of '${mood}'. Use memory, context, and empathy.`;

  const messages = [
    { role: 'system', content: systemPrompt },
    ...context,
    { role: 'user', content: userInput }
  ];

  try {
    const completion = await openai.createChatCompletion({
      model: 'gpt-4o',
      messages: messages,
      temperature: 0.7
    });

    const reply = completion.data.choices[0].message.content;
    memory.saveExchange(userInput, reply);
    feedback.logFeedback(userInput, reply);
    return reply;
  } catch (err) {
    console.error('🧠 AetherCore Error:', err);
    return "I'm having trouble thinking clearly right now. Let's try again.";
  }
}

module.exports = {
  generateResponse
};
