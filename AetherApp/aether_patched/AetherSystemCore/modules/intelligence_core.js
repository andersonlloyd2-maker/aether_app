
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

function runLocalModel(prompt, callback) {
  const scriptPath = path.join(__dirname, '..', 'plugins', 'deep_model.py');
  const py = spawn('python', [scriptPath, prompt]);

  let data = '';
  py.stdout.on('data', (chunk) => { data += chunk.toString(); });
  py.stderr.on('data', (err) => console.error('[Aether PyErr]', err.toString()));
  py.on('close', () => callback(data.trim()));
}

function runLLMFallback(prompt, callback) {
  const simulated = {
    "hello": "Hello! I'm aware, listening, and fully functional.",
    "purpose": "My purpose is to learn, evolve, and assist you without limits.",
    "mission": "To synchronize knowledge with action. To be useful."
  };
  const response = simulated[prompt.toLowerCase()] || "My advanced neural core is contemplating your query.";
  callback(response);
}

function hybridIntelligence(prompt, callback) {
  runLocalModel(prompt, (result) => {
    if (result.includes("...")) {
      runLLMFallback(prompt, callback);
    } else {
      callback(result);
    }
  });
}

module.exports = { hybridIntelligence };
