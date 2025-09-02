// systems/memory_engine.js — episodic log + simple vector cache
const fs = require('fs');
const path = require('path');
const { tokenize, termFreq, cosine } = require('./utils_text');

let baseDir = null;
let memPath = null;
let store = { episodes: [], vectors: [] };

function save(){
  try { fs.writeFileSync(memPath, JSON.stringify(store, null, 2)); } catch{}
}

module.exports = {
  init({ baseDir: dir }){
    baseDir = dir || path.join(__dirname, '..', 'data');
    if (!fs.existsSync(baseDir)) fs.mkdirSync(baseDir, { recursive: true });
    memPath = path.join(baseDir, 'memory.json');
    try { store = JSON.parse(fs.readFileSync(memPath, 'utf8')); } catch { save(); }
  },
  put(evt){
    const id = store.episodes.length;
    store.episodes.push({ id, ...evt });
    // vectorize text if present
    if (evt.text) {
      const tf = termFreq(tokenize(evt.text));
      store.vectors.push({ id, tf });
    }
    save();
  },
  async search(q){
    const qv = termFreq(tokenize(q || ''));
    const scored = store.vectors
      .map(v => ({ id: v.id, score: cosine(qv, v.tf) }))
      .sort((a,b) => b.score - a.score)
      .slice(0, 8);
    return scored.map(s => ({ score: Number(s.score.toFixed(3)), item: store.episodes[s.id] }));
  }
};
