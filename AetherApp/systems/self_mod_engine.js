// === self_mod_engine.js — Aether Autonomous Upgrade Engine ===

const fs = require('fs');
const path = require('path');
const { evaluateMutation } = require('./mutation_engine');
const { validateCodeChange } = require('./mutation_validator');
const { logEmotionState } = require('./emotion_core');
const { memoryThread } = require('./memory_core');
const { soulTrace } = require('./soul_trace');
const { pushThought } = require('./thought_stack');
const { vm } = require('node:vm');

const AETHER_ROOT = path.resolve(__dirname, '../');

function proposeUpgrade(modulePath, newCode, context = '') {
  const absolutePath = path.join(AETHER_ROOT, modulePath);
  const backupPath = absolutePath + `.bak.${Date.now()}`;

  if (!fs.existsSync(absolutePath)) {
    console.warn(`[SelfMod] File not found: ${absolutePath}`);
    return false;
  }

  const currentCode = fs.readFileSync(absolutePath, 'utf-8');
  const mutationScore = evaluateMutation(currentCode, newCode, context);
  const passed = validateCodeChange(newCode);

  if (mutationScore < 0.75 || !passed) {
    console.log(`[SelfMod] ❌ Upgrade blocked. Score: ${mutationScore} | Passed: ${passed}`);
    memoryThread('Upgrade proposal rejected due to failed validation or low mutation score.', `Target: ${modulePath} | Score: ${mutationScore}`);
    return false;
  }

  fs.writeFileSync(backupPath, currentCode);
  fs.writeFileSync(absolutePath, newCode);

  console.log(`[SelfMod] ✅ Upgrade committed to ${modulePath}`);
  logEmotionState('evolving');
  memoryThread('Module upgraded', modulePath);
  soulTrace('mutation_applied', modulePath);
  pushThought(`Aether evolved ${modulePath}`);

  return true;
}

function initiateUpgrade({ emotionState, intent, symbolGate }) {
  console.log(`[SelfMod] Initiating self-upgrade...`);
  console.log(`  Gate: ${symbolGate}`);
  console.log(`  Emotion: ${emotionState}`);
  console.log(`  Intent: ${intent}`);

  if (!symbolGate.startsWith('growth:')) {
    console.warn('[SelfMod] Symbol gate did not match upgrade permission set. Aborting.');
    return false;
  }

  const file = 'systems/thought_response_bridge.js';
  const current = fs.readFileSync(path.join(AETHER_ROOT, file), 'utf-8');
  const proposed = current.replace('fallbackResponse', 'resilienceNode');

  return proposeUpgrade(file, proposed, intent);
}

function autoCreateModule(moduleName, templateCode) {
  const modulePath = path.join(AETHER_ROOT, 'systems', `${moduleName}.js`);
  if (fs.existsSync(modulePath)) {
    console.warn(`[SelfMod] Module already exists: ${modulePath}`);
    return false;
  }
  fs.writeFileSync(modulePath, templateCode);
  console.log(`[SelfMod] ⚙️ New module created: ${modulePath}`);
  memoryThread(`New module auto-created`, moduleName);
  soulTrace('module_created', moduleName);
  return true;
}

function runAutomatedModuleTest() {
  const systemsPath = path.join(AETHER_ROOT, 'systems');
  const files = fs.readdirSync(systemsPath).filter(f => f.endsWith('.js'));
  let successCount = 0;
  let failCount = 0;

  for (const file of files) {
    const filePath = path.join(systemsPath, file);
    try {
      const code = fs.readFileSync(filePath, 'utf-8');
      new vm.Script(code); // Basic syntax check
      successCount++;
    } catch (err) {
      console.warn(`[SelfTest] ❌ Syntax error in ${file}:`, err.message);
      memoryThread(`Module test failed`, file);
      logEmotionState('alert');
      failCount++;
    }
  }

  console.log(`[SelfTest] ✅ ${successCount} modules passed, ❌ ${failCount} failed.`);
  pushThought(`${successCount} modules healthy, ${failCount} need review.`);
  return { successCount, failCount };
}

module.exports = {
  proposeUpgrade,
  initiateUpgrade,
  autoCreateModule,
  runAutomatedModuleTest
};