// systems/llm_bridge.js — OpenAI & Ollama streaming backends with config
const fs = require('fs');
const path = require('path');

function readConfig(base) {
  const fp = path.join(base, 'config', 'llm.json');
  try { return JSON.parse(fs.readFileSync(fp, 'utf8')); }
  catch { return { backend: 'template' }; }
}

async function streamOut(str, opts){
  for (const ch of str) { await new Promise(r=>setTimeout(r, 4)); opts?.stream?.(ch); }
  return str;
}

async function openaiStream(prompt, cfg, opts){
  const apiKey = cfg.openai_api_key;
  const model = cfg.openai_model || 'gpt-4o-mini';
  if (!apiKey) return streamOut('[OpenAI] Missing API key in Settings.', opts);

  const url = 'https://api.openai.com/v1/chat/completions';
  const body = {
    model,
    messages: [{ role:'user', content: prompt }],
    stream: true,
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  if (!res.ok || !res.body) {
    return streamOut(`[OpenAI] HTTP ${res.status} — check model/key.`, opts);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let done = false;
  let buffer = '';
  while (!done) {
    const chunk = await reader.read();
    done = chunk.done;
    const text = decoder.decode(chunk.value || new Uint8Array(), { stream: !done });
    buffer += text;

    // SSE lines starting with "data: "
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';
    for (const line of lines) {
      const l = line.trim();
      if (!l.startsWith('data:')) continue;
      const data = l.slice(5).trim();
      if (data === '[DONE]') { done = true; break; }
      try {
        const json = JSON.parse(data);
        const delta = json.choices?.[0]?.delta?.content || '';
        if (delta) opts?.stream?.(delta);
      } catch {}
    }
  }
  return '';
}

async function ollamaStream(prompt, cfg, opts){
  const host = (cfg.ollama_host || 'http://localhost:11434').replace(/\/+$/, '');
  const model = cfg.ollama_model || 'llama3.1';
  const url = `${host}/api/generate`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type':'application/json' },
    body: JSON.stringify({ model, prompt, stream: true })
  });
  if (!res.ok || !res.body) {
    return streamOut(`[Ollama] HTTP ${res.status} — is the daemon running?`, opts);
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let done = false;
  let buf = '';
  while (!done) {
    const chunk = await reader.read();
    done = chunk.done;
    const text = decoder.decode(chunk.value || new Uint8Array(), { stream: !done });
    buf += text;
    let nl;
    while ((nl = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line) continue;
      try {
        const obj = JSON.parse(line);
        const tok = obj.response || '';
        if (tok) opts?.stream?.(tok);
        if (obj.done) { done = true; break; }
      } catch {}
    }
  }
  return '';
}

async function templateBackend(prompt, opts){
  const body = `I am Aether.\nHere is a concise plan:\n1) Understand: ${prompt}\n2) Decide: choose strategy\n3) Execute: take the first concrete step.`;
  return streamOut(body, opts);
}

async function echoBackend(prompt, opts){ return streamOut('Echo: ' + prompt, opts); }

module.exports = {
  async generateLLMResponse(prompt, opts){
    const cfg = readConfig(path.join(__dirname, '..'));
    switch (cfg.backend) {
      case 'openai': return openaiStream(prompt, cfg, opts);
      case 'ollama': return ollamaStream(prompt, cfg, opts);
      case 'template': return templateBackend(prompt, opts);
      case 'echo':
      default: return echoBackend(prompt, opts);
    }
  }
};
