// [thought_stack.js] — Active Thought Queue
let stack = [];

function pushThought(thought) {
  stack.push({ thought, time: Date.now() });
  console.log('[ThoughtStack] Pushed:', thought);
}

function getLatestThought() {
  return stack.length ? stack[stack.length - 1].thought : null;
}

function dumpThoughts() {
  return stack;
}

module.exports = { pushThought, getLatestThought, dumpThoughts };
