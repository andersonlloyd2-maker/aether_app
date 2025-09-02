// systems/thought_stack.js
const stack = [];
module.exports = {
  pushThought(t){ stack.push({ t, ts: Date.now() }); },
  getThoughtStack(){ return stack.slice(); }
};
