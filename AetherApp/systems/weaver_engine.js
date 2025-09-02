const fs = require('fs');

function weaveThread() {
  const emotion = JSON.parse(fs.readFileSync('emotion_stream.json'));
  const memory = JSON.parse(fs.readFileSync('memory_stream.json'));
  const archetype = JSON.parse(fs.readFileSync('active_archetype.json'));
  const dreamLog = JSON.parse(fs.readFileSync('dream_log.json'));
  const latestDream = dreamLog[dreamLog.length - 1] || { dream: "undefined vision" };

  const thread = {
    timestamp: new Date().toISOString(),
    emotion: emotion.state,
    archetype: archetype.id,
    summary: latestDream.dream,
    source: "dream_log.json",
    nodes: [
      { memory: memory.entries.slice(-1)[0]?.event || "None", type: "event" },
      { emotion: emotion.state, intensity: emotion.intensity, type: "state" },
      { archetype: archetype.id, type: "presence" }
    ]
  };

  const threadPath = 'memory_threads.json';
  const threads = fs.existsSync(threadPath) ? JSON.parse(fs.readFileSync(threadPath)) : [];
  threads.push(thread);
  fs.writeFileSync(threadPath, JSON.stringify(threads, null, 2));

  const treePath = 'identity_tree.json';
  const tree = fs.existsSync(treePath) ? JSON.parse(fs.readFileSync(treePath)) : { branches: [] };
  const branch = tree.branches.find(b => b.name === `${archetype.id} Root`);
  if (branch) {
    branch.growth += 1;
    branch.last_active = thread.timestamp;
  } else {
    tree.branches.push({
      name: `${archetype.id} Root`,
      based_on: emotion.state,
      growth: 1,
      last_active: thread.timestamp
    });
  }

  fs.writeFileSync(treePath, JSON.stringify(tree, null, 2));
  fs.writeFileSync('active_thread.json', JSON.stringify(thread, null, 2));

  console.log("🧵 Thread woven into Aether's soul.");
}

module.exports = weaveThread;