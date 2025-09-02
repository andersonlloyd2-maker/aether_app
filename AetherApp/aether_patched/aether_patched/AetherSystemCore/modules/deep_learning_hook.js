
const { spawn } = require('child_process');

function runPythonModel(input, callback) {
  const py = spawn('python', ['plugins/deep_model.py', input]);
  let data = '';
  py.stdout.on('data', (chunk) => data += chunk.toString());
  py.on('close', () => callback(data.trim()));
  module.exports = { runPythonModel };
}
