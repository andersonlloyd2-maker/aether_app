// test_roundtrip.js — Aether v2.5: Roundtrip Interaction Simulator

const { queryLLM } = require('./llm_bridge');
const memory = require('./memory_core');
const emotion = require('./emotion_core');
const voice = require('./voice_output');
const overlay = require('./overlay_bridge');
const persona = require('./aether_persona');

const input = process.argv.slice(2).join(" ") || "Hello Aether, what is your purpose?";

async function testInteraction(userInput) {
  console.log("\n🔹 Starting Test Roundtrip...\n");
  console.log(`🧠 [Input]: ${userInput}`);

  const currentMood = emotion.getCurrentState();
  const memoryTrace = memory.getContextThread();

  console.log(`💫 [Emotion]: ${currentMood.mood}`);
  console.log(`🧬 [Memory Thread]: ${memoryTrace.summary}`);

  const response = await queryLLM(userInput);

  console.log(`\n🎤 [Response]: ${response}`);

  // Speak it aloud
  if (voice && voice.speak) {
    voice.speak(response);
  }

  // Display overlay
  if (overlay && overlay.showResponse) {
    overlay.showResponse({
      user: userInput,
      bot: response,
      mood: currentMood.mood
    });
  }

  // Thread to memory
  memory.memoryThread(userInput, response);

  console.log(`\n✅ Roundtrip Complete.\n`);
}

testInteraction(input);