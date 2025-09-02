// systems/utils_text.js — tiny tokenizer + tf embedding
function tokenize(text){
  return (text.toLowerCase().match(/[a-z0-9]+/g) || []).filter(w => w.length>1);
}
function termFreq(tokens){
  const map = Object.create(null);
  for(const t of tokens) map[t] = (map[t]||0)+1;
  const norm = Math.sqrt(Object.values(map).reduce((a,b)=>a+b*b,0)) || 1;
  for(const k in map) map[k] /= norm;
  return map;
}
function cosine(a,b){
  let sum = 0;
  for(const k in a) if(b[k]) sum += a[k]*b[k];
  return sum;
}
module.exports = { tokenize, termFreq, cosine };
