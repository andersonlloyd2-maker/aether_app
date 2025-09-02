// systems/llm_bridge.js — backend switch + token streaming (stub)
const fs = require('fs');
const path = require('path');

function readConfig() {
  const fp = path.join(__dirname, '..', 'config', 'llm.json');
  try { return JSON.parse(fs.readFileSync(fp, 'utf8')); }
  catch { return { backend: 'template', tts: true }; }
}

function* tokenizeStream(text){
  for (const ch of text) yield ch;
}
async function streamOut(str, opts){
  for (const ch of tokenizeStream(str)) {
    await new Promise(r => setTimeout(r, 8));
    opts?.stream?.(ch);
  }
}
async function echoBackend(prompt, opts){
  const resp = `Echo: ${prompt}`;
  await streamOut(resp, opts);
  return resp;
}
async function templateBackend(prompt, opts){
  const body = [
    "I am Aether. ",
    "Here's my take: ",
    prompt,
    " — and a plan of action: ",
    "1) Assess  ",
    "2) Decide  ",
    "3) Execute."
  ].join('');
  await streamOut(body, opts);
  return body;
}
async function openaiBackend(prompt, opts){
  const preview = "[OpenAI backend configured — streaming preview]\\n" + prompt.slice(0, 180);
  await streamOut(preview, opts);
  return preview;
}
async function ollamaBackend(prompt, opts){
  const preview = "[Ollama backend configured — streaming preview]\\n" + prompt.slice(0, 180);
  await streamOut(preview, opts);
  return preview;
}

module.exports = {
  async generateLLMResponse(prompt, opts){
    const { backend } = readConfig();
    switch(backend){
      case 'openai': return openaiBackend(prompt, opts);
      case 'ollama': return ollamaBackend(prompt, opts);
      case 'echo': return echoBackend(prompt, opts);
      case 'template':
      default: return templateBackend(prompt, opts);
    }
  }
};
