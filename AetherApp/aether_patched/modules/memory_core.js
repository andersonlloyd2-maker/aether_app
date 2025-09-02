// memory_core.js
const memory = {
  shortTerm: [],
  longTerm: []
};

export function remember(input) {
  memory.shortTerm.push(input);
  if (memory.shortTerm.length > 5) {
    memory.longTerm.push(memory.shortTerm.shift());
  }
}

export function recallRecent() {
  return memory.shortTerm.slice(-5);
}

export function recallAll() {
  return memory.longTerm.concat(memory.shortTerm);
}