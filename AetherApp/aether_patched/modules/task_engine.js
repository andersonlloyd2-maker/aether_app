// task_engine.js
const taskQueue = [];

export function scheduleTask(task, delay = 1000) {
  taskQueue.push({ task, delay });
}

export function runTaskLoop(log) {
  if (taskQueue.length === 0) return;

  const { task, delay } = taskQueue.shift();
  log("[Task] Executing: " + task.name);
  setTimeout(() => {
    task();
    runTaskLoop(log);
  }, delay);
}