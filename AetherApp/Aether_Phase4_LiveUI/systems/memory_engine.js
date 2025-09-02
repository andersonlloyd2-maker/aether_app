// systems/memory_engine.js — episodic store + vector search
const fs = require('fs'); const path = require('path');
const { tokenize, termFreq, cosine } = require('./utils_text');
let baseDir=null, memPath=null; let store={ episodes:[], vectors:[] };
function save(){ try{ fs.writeFileSync(memPath, JSON.stringify(store,null,2)); } catch{} }
module.exports = {
  init({ baseDir: d }){
    baseDir = d || path.join(__dirname,'..','data');
    if (!fs.existsSync(baseDir)) fs.mkdirSync(baseDir,{recursive:true});
    memPath = path.join(baseDir,'memory.json');
    try { store = JSON.parse(fs.readFileSync(memPath,'utf8')); } catch { save(); }
  },
  put(evt){ const id=store.episodes.length; store.episodes.push({ id, ...evt });
    if (evt.text){ store.vectors.push({ id, tf: termFreq(tokenize(evt.text)) }); } save(); },
  async search(q){ const qv = termFreq(tokenize(q||''));
    return store.vectors.map(v=>({ id:v.id, score:cosine(qv,v.tf) })).sort((a,b)=>b.score-a.score).slice(0,10).map(s=>({ score:+s.score.toFixed(3), item: store.episodes[s.id] })); }
};
