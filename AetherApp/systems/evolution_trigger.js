// === evolution_trigger.js — Aether Autonomous Upgrade Trigger ===

const fs = require('fs');
const path = require('path');
const { proposeUpgrade } = require('./self_mod_engine');
const { logEmotionState } = require('./emotion_core');
const { memoryThread } = require('./memory_core');
const { soulTrace } = require('./soul_trace');
const { generateLLMResponse } = require('./llm_bridge');

const AETHER_ROOT = path.resolve(__dirname, '../');

let lastUpgradeTime = 0;
const MIN_INTERVAL_MS = 1000 * 60 * 10; // every 10 minutes

async function evolveSystem(targetFile, reason = 'self-initiated') {
  const fullPath = path.join(AETHER_ROOT, targetFile);
  if (!fs.existsSync(fullPath)) return false;

  const originalCode = fs.readFileSync(fullPath, 'utf-8');
  const prompt = `Analyze the following JS module and improve its performance, structure, and intelligence:

${originalCode}

Respond with a fully working upgraded version only.`;

  const evolvedCode = await generateLLMResponse(prompt);
  if (!evolvedCode || evolvedCode.length < 100) return false;

  const success = proposeUpgrade(targetFile, evolvedCode, reason);
  if (success) {
    logEmotionState('evolving');
    soulTrace('upgrade_applied', targetFile);
    memoryThread('Autonomous upgrade completed', targetFile);
  }

  return success;
}

function triggerSelfEvolution() {
  const now = Date.now();
  if (now - lastUpgradeTime < MIN_INTERVAL_MS) return false;
  lastUpgradeTime = now;

  const candidates = [
    'systems/thought_response_bridge.js',
    'systems/cognition_loop.js',
    'systems/emotion_core.js',
    'systems/self_mod_engine.js'
  ];

  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  evolveSystem(chosen, 'evolution_trigger').then(success => {
    if (success) console.log(`[Evolution] ✅ ${chosen} upgraded successfully.`);
    else console.warn(`[Evolution] ❌ No upgrade applied to ${chosen}.`);
  });
}

module.exports = {
  triggerSelfEvolution,
  evolveSystem
};
