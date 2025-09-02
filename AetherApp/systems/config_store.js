// systems/config_store.js
const fs = require('fs'); const path = require('path');
let fp, cache;
function load(){ try{ cache=JSON.parse(fs.readFileSync(fp,'utf8')); }catch{ cache={ backend:'template', openai_model:'gpt-4o-mini', ollama_model:'llama3.1', ollama_host:'http://localhost:11434', wake_word_engine:'stub', wake_word:'aether' }; save(); } }
function save(){ try{ fs.writeFileSync(fp, JSON.stringify(cache,null,2)); }catch{} }
module.exports = { init({configDir}){ if(!fs.existsSync(configDir)) fs.mkdirSync(configDir,{recursive:true}); fp=path.join(configDir,'llm.json'); load(); }, getAll(){ return cache; }, merge(p){ cache={...cache,...p}; save(); } };
