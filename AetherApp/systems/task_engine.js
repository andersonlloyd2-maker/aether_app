
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const TASK_LOG = path.join(__dirname, '..', 'task_log.json');
const taskMemory = [];

function log(task, result) {
  const entry = {
    ...task,
    result,
    timestamp: new Date().toISOString()
  };
  taskMemory.push(entry);
  fs.writeFileSync(TASK_LOG, JSON.stringify(taskMemory, null, 2));
}

function scheduleCommand(timeMs, command) {
  setTimeout(() => {
    exec(command, (err, stdout, stderr) => {
      const result = err ? stderr : stdout;
      log({ type: 'scheduled_command', command }, result);
    });
  }, timeMs);
}

function writeReminder(message, delayMs = 60000) {
  setTimeout(() => {
    log({ type: 'reminder', message }, 'Reminder triggered.');
  }, delayMs);
}

module.exports = {
  scheduleCommand,
  writeReminder,
  log
};
