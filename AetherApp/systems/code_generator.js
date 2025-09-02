// === code_generator.js — Aether Autonomous Code Generation Engine ===

const fs = require('fs');
const path = require('path');
const llm = require('./llm_bridge');
const memory = require('./aether_memory_core');
const systemLog = require('./logging_system');
const emotion = require('./aether_emotion_core');

let lastGeneratedCode = null;

// === Generate Code Snippet From Prompt ===
async function generateCode(prompt, language = 'javascript') {
  try {
    const fullPrompt = `You are Aether, an elite coding assistant. Generate a clean and functional ${language} snippet for the following request:\n\n"${prompt}"`;

    const code = await llm.generateLLMResponse(fullPrompt);

    lastGeneratedCode = {
      language,
      prompt,
      code,
      timestamp: new Date().toISOString()
    };

    memory.logMemory({
      type: 'code_gen',
      meta: { language, source: 'aether_code_generator' },
      prompt,
      response: code
    });

    systemLog.logActivity(`[CodeGen] ✅ Code generated for: "${prompt}"`);
    emotion.logEmotionState('focus');

    return code;
  } catch (err) {
    systemLog.logCritical(`[CodeGen] ❌ Error generating code: ${err.message}`);
    return `// Error generating code: ${err.message}`;
  }
}

// === Save Generated Code To Disk (Optional Manual Export) ===
function saveCodeToFile(filename = 'generated_code.js') {
  if (!lastGeneratedCode) {
    systemLog.logActivity('[CodeGen] 🟡 No code generated to save.');
    return false;
  }

  const outPath = path.join(__dirname, 'output', filename);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, lastGeneratedCode.code, 'utf-8');

  systemLog.logActivity(`[CodeGen] 💾 Saved generated code to: ${outPath}`);
  return true;
}

// === Exposed Interface ===
module.exports = {
  generateCode,
  saveCodeToFile,
  getLastGenerated: () => lastGeneratedCode
};