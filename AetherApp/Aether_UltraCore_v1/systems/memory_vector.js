// systems/memory_vector.js — episodic store + TF cosine search
const fs = require('fs'); const path = require('path');
let baseDir, memPath, bus;
let store = { episodes: [], vectors: [] };
function tok(s){ return (s.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(w=>w.length>1); }
function tf(tokens){ const m={}; for(const t of tokens) m[t]=(m[t]||0)+1; const n=Math.sqrt(Object.values(m).reduce((a,b)=>a+b*b,0))||1; for(const k in m) m[k]/=n; return m; }
function cos(a,b){ let s=0; for(const k in a) if(b[k]) s+=a[k]*b[k]; return s; }
function save(){ try{ fs.writeFileSync(memPath, JSON.stringify(store,null,2)); } catch{} }
module.exports = {
  init({ baseDir: d, bus: b }){ bus=b; baseDir=d||path.join(__dirname,'..','data'); if(!fs.existsSync(baseDir)) fs.mkdirSync(baseDir,{recursive:true}); memPath=path.join(baseDir,'memory.json'); try{ store=JSON.parse(fs.readFileSync(memPath,'utf8')); }catch{ save(); } },
  put(evt){ const id=store.episodes.length; store.episodes.push({ id, ...evt }); if(evt.text){ store.vectors.push({ id, tf: tf(tok(evt.text)) }); } save(); bus?.emit('memory:new', evt); },
  async search(q){ const qv=tf(tok(q||'')); return store.vectors.map(v=>({ id:v.id, score:cos(qv,v.tf) })).sort((a,b)=>b.score-a.score).slice(0,10).map(s=>({ score:+s.score.toFixed(3), item: store.episodes[s.id] })); }
};
