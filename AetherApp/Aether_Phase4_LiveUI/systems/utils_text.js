// systems/utils_text.js — tokenizer + term-frequency + cosine
function tokenize(text){ return (text.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(w=>w.length>1); }
function termFreq(tokens){ const m={}; for(const t of tokens) m[t]=(m[t]||0)+1; const n=Math.sqrt(Object.values(m).reduce((a,b)=>a+b*b,0))||1; for(const k in m) m[k]/=n; return m; }
function cosine(a,b){ let s=0; for(const k in a) if(b[k]) s+=a[k]*b[k]; return s; }
module.exports = { tokenize, termFreq, cosine };
