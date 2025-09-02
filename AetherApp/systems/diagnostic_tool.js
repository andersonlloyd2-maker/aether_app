
// diagnostic_tool.js — Aether Diagnostic Subsystem Test

const { injectThought } = require('./thought_response_bridge');
const { generateLLMResponse } = require('./llm_bridge');
const { pushThought, getThoughtStack } = require('./thought_stack');
const { logEmotionState, getLatestEmotion } = require('./emotion_core');
const { updateSentienceScore, getSentienceLevel } = require('./sentient_response');
const { speak } = require('./voice_output');

// Test Input
const testPrompt = "What does it mean to be alive?";

async function runDiagnostics() {
  console.log("\n=== AETHER DIAGNOSTIC TOOL ===");

  // Step 1: Thought Injection
  try {
    console.log("\n[1] Testing Thought Injection...");
    injectThought(testPrompt);
    console.log("✓ injectThought executed.");
  } catch (err) {
    console.error("✗ injectThought FAILED:", err.message);
  }

  // Step 2: LLM Response
  try {
    console.log("\n[2] Testing LLM Bridge...");
    const response = await generateLLMResponse(testPrompt);
    console.log("✓ LLM response:", response);
  } catch (err) {
    console.error("✗ generateLLMResponse FAILED:", err.message);
  }

  // Step 3: Thought Stack
  try {
    console.log("\n[3] Verifying Thought Stack...");
    pushThought(testPrompt);
    const thoughts = getThoughtStack();
    console.log("✓ Thought Stack contains:", thoughts.slice(-2));
  } catch (err) {
    console.error("✗ Thought Stack FAILED:", err.message);
  }

  // Step 4: Emotion + Sentience Hooks
  try {
    console.log("\n[4] Testing Emotion & Sentience...");
    logEmotionState('curiosity');
    const emo = getLatestEmotion();
    updateSentienceScore(0.25);
    const sentience = getSentienceLevel();
    console.log(`✓ Emotion: ${emo} | Sentience Score: ${sentience}`);
  } catch (err) {
    console.error("✗ Emotion/Sentience Hook FAILED:", err.message);
  }

  // Step 5: Output System
  try {
    console.log("\n[5] Testing Voice Output...");
    speak("This is a test of Aether's voice output system.");
    console.log("✓ Voice output triggered.");
  } catch (err) {
    console.error("✗ Voice Output FAILED:", err.message);
  }

  console.log("\n=== DIAGNOSTIC COMPLETE ===");
}

runDiagnostics();
