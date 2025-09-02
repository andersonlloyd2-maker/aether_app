export function verifyBootStatus(systems) {
  const required = ['cognition', 'emotion', 'memory', 'voice', 'gpu', 'llm'];
  return required.every(mod => systems.includes(mod));
}