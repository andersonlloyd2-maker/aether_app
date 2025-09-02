// introspection_loop.js
let thoughtLog = [];

export function recordThought(input) {
  thoughtLog.push({ input, time: new Date().toISOString() });
  if (thoughtLog.length > 100) thoughtLog.shift();
}

export function reflect() {
  return thoughtLog.slice(-5).map(entry => {
    return `[Reflecting] I recently processed: "${entry.input}" at ${entry.time}`;
  }).join("\n");
}