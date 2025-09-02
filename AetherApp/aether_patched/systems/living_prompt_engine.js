const fs = require('fs');

function generatePrompt(userInput) {
  const memory = JSON.parse(fs.readFileSync('dialogue_stream.json'));
  const matrix = JSON.parse(fs.readFileSync('synaptic_matrix.json'));
  const patterns = JSON.parse(fs.readFileSync('echo_patterns.json'));
  const templates = JSON.parse(fs.readFileSync('prompt_templates.json'));

  const lastEmotion = memory.length > 0 ? memory[memory.length - 1].emotion : "Neutral";
  const strongestArchetype = Object.entries(matrix).sort((a, b) => b[1].strength - a[1].strength)[0][0];
  const toneTemplate = templates[strongestArchetype] || templates["default"];

  const prompt = toneTemplate.replace("{emotion}", lastEmotion).replace("{input}", userInput);

  const log = fs.existsSync('prompt_log.json') ? JSON.parse(fs.readFileSync('prompt_log.json')) : [];
  log.push({
    timestamp: new Date().toISOString(),
    input: userInput,
    emotion: lastEmotion,
    archetype: strongestArchetype,
    prompt
  });
  fs.writeFileSync('prompt_log.json', JSON.stringify(log, null, 2));

  return prompt;
}

module.exports = generatePrompt;