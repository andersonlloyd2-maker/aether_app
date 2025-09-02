const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const TASK_LOG = path.join(__dirname, 'task_log.json');
const taskMemory = [];

function logTask(task) {
  taskMemory.push({ ...task, timestamp: new Date().toISOString() });
  fs.writeFileSync(TASK_LOG, JSON.stringify(taskMemory, null, 2));
}

function autoBackup(src, dest) {
  const cmd = `cp -r ${src} ${dest}`;
  exec(cmd, (err, stdout, stderr) => {
    const result = err ? stderr : stdout;
    logTask({ action: 'backup', source: src, destination: dest, result });
    console.log(result || 'Backup completed.');
  });
}

function monitorFolder(folder) {
  fs.watch(folder, (event, filename) => {
    if (filename) {
      logTask({ action: 'change_detected', file: filename, event });
      console.log(`Detected ${event} on ${filename}`);
    }
  });
}

function scheduleTask(delayMs, command) {
  setTimeout(() => {
    exec(command, (err, stdout, stderr) => {
      const result = err ? stderr : stdout;
      logTask({ action: 'scheduled_command', command, result });
      console.log(result || 'Scheduled task executed.');
    });
  }, delayMs);
}

// Example usage
if (require.main === module) {
  console.log('[Aether Automation] Task engine ready.');
  // monitorFolder('./watch'); // Uncomment to watch a folder
  // autoBackup('./source', './backup'); // Sample call
  // scheduleTask(5000, 'echo "Scheduled task ran."'); // Sample schedule
}

module.exports = {
  logTask,
  autoBackup,
  monitorFolder,
  scheduleTask
};
