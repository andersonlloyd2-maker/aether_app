function forwardResponse(input) {
  const response = `Simulated response to "${input}"`;
  console.log(`[LLM] ${response}`);
  return response;
}

function init() {
  console.log('[LLM] Bridge active.');
}

module.exports = { init, forwardResponse };