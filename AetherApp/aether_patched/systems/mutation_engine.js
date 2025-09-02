const fs = require('fs');

function applyMutation() {
  const patch = JSON.parse(fs.readFileSync('auto_patch.json'));
  const logFile = 'mutation_log.json';
  let log = [];

  if (fs.existsSync(logFile)) {
    log = JSON.parse(fs.readFileSync(logFile));
  }

  if (patch.type === "insert" && patch.target && patch.trigger && patch.action) {
    const filePath = patch.target;
    const code = fs.readFileSync(filePath, 'utf8');

    if (!code.includes(patch.action)) {
      const mutated = code.replace(patch.trigger, `${patch.trigger}\n${patch.action}`);
      fs.writeFileSync(filePath, mutated);

      log.push({
        timestamp: new Date().toISOString(),
        file: filePath,
        change: patch.action
      });

      fs.writeFileSync(logFile, JSON.stringify(log, null, 2));
    }
  }
}

module.exports = applyMutation;