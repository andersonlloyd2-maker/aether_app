// systems/graph_memory.js — lightweight knowledge graph
const fs = require('fs'); const path = require('path');
let fp, graph={ nodes:[], edges:[] }, bus;
function save(){ try{ fs.writeFileSync(fp, JSON.stringify(graph,null,2)); }catch{} }
function addNode(label){ let n = graph.nodes.find(x=>x.label===label); if(!n){ n={ id: graph.nodes.length, label }; graph.nodes.push(n);} return n; }
function link(a,b,rel){ graph.edges.push({ from:a.id, to:b.id, rel }); }
function extractEntities(text){
  // naive capitalized-word extractor; replace with NER later
  const m = text.match(/\b[A-Z][a-zA-Z0-9_]+\b/g) || [];
  return Array.from(new Set(m)).slice(0,8);
}
module.exports = {
  init({ baseDir, bus: b }){
    bus=b;
    fp=path.join(baseDir||path.join(__dirname,'..','data'),'graph.json');
    try{ graph=JSON.parse(fs.readFileSync(fp,'utf8')); }catch{ save(); }
    bus?.on('memory:new', evt => {
      if(!evt?.text) return;
      const ents = extractEntities(evt.text);
      for(let i=0;i<ents.length-1;i++){ const a=addNode(ents[i]); const b=addNode(ents[i+1]); link(a,b,'cooccur'); }
      save();
    });
  },
  dump(){ return graph; },
  query(q){ // basic rel filter
    const out = graph.edges.filter(e => (e.rel||'').includes(q||''));
    return out.slice(0,50);
  }
};
