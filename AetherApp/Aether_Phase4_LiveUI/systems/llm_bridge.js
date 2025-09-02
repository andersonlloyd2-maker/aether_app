// systems/llm_bridge.js — OpenAI/Ollama/template with streaming
const fs = require('fs'); const path = require('path');

function readConfig(base){ try{ return JSON.parse(fs.readFileSync(path.join(base,'config','llm.json'),'utf8')); } catch{ return { backend:'template' }; } }
async function streamOut(str, opts){ for (const ch of str){ await new Promise(r=>setTimeout(r,5)); opts?.stream?.(ch); } return str; }

async function openaiBackend(prompt, cfg, opts){
  const key = cfg.openai_api_key; const model = cfg.openai_model || 'gpt-4o-mini';
  if (!key) return streamOut('[OpenAI] Missing API key in Settings.', opts);
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, messages:[{ role:'user', content: prompt }], stream: true })
  });
  if (!res.ok || !res.body) return streamOut(`[OpenAI] HTTP ${res.status}`, opts);
  const reader = res.body.getReader(); const dec = new TextDecoder('utf-8'); let done=false, buf='';
  while(!done){
    const ch = await reader.read(); done = ch.done;
    const text = dec.decode(ch.value || new Uint8Array(), { stream: !done });
    buf += text; const lines = buf.split('\\n'); buf = lines.pop() || '';
    for (const line of lines){
      const l = line.trim(); if(!l.startsWith('data:')) continue;
      const data = l.slice(5).trim(); if (data === '[DONE]'){ done=true; break; }
      try { const j = JSON.parse(data); const delta = j.choices?.[0]?.delta?.content || ''; if (delta) opts?.stream?.(delta); } catch {}
    }
  }
  return '';
}

async function ollamaBackend(prompt, cfg, opts){
  const host = (cfg.ollama_host||'http://localhost:11434').replace(/\\/+$/,'');
  const model = cfg.ollama_model || 'llama3.1';
  const res = await fetch(`${host}/api/generate`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, prompt, stream: true })
  });
  if (!res.ok || !res.body) return streamOut(`[Ollama] HTTP ${res.status}`, opts);
  const reader = res.body.getReader(); const dec = new TextDecoder('utf-8'); let done=false, buf='';
  while(!done){
    const ch = await reader.read(); done = ch.done;
    const text = dec.decode(ch.value || new Uint8Array(), { stream: !done });
    buf += text; let nl;
    while((nl = buf.indexOf('\\n')) >= 0){
      const line = buf.slice(0,nl).trim(); buf = buf.slice(nl+1);
      if (!line) continue;
      try{ const o = JSON.parse(line); const tok = o.response || ''; if (tok) opts?.stream?.(tok); if (o.done) { done = true; break; } } catch {}
    }
  }
  return '';
}

async function templateBackend(prompt, opts){
  const body = `I am Aether.\\nLive response to: ${prompt}\\nPlan:\\n1) Understand\\n2) Decide\\n3) Execute`;
  return streamOut(body, opts);
}

module.exports = {
  async generate(prompt, opts){
    const cfg = readConfig(path.join(__dirname,'..'));
    switch(cfg.backend){
      case 'openai': return openaiBackend(prompt, cfg, opts);
      case 'ollama': return ollamaBackend(prompt, cfg, opts);
      case 'template':
      default: return templateBackend(prompt, opts);
    }
  }
};
