
const memoryLog = [];

function remember(input, response) {
  memoryLog.push({ input, response, timestamp: Date.now() });
}

function recall(query) {
  return memoryLog
    .filter(entry => entry.input.includes(query) || entry.response.includes(query))
    .map(entry => `${new Date(entry.timestamp).toLocaleString()} - You: ${entry.input} | Aether: ${entry.response}`);
}

function forgetLast() {
  return memoryLog.pop();
}

function fullMemory() {
  return [...memoryLog];
}

module.exports = { remember, recall, forgetLast, fullMemory };
