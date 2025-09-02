// systems/thought_streamer.js — Autonomous Thought Channel

const fs = require('fs');
const path = require('path');

const { cognitionThread, generateThought } = require('./cognition_loop');
const { pushThought } = require('./thought_stack');
const { memoryThread } = require('./memory_engine');

const STREAM_LOG = path.join(__dirname, '..', 'logs', 'thought_stream_log.json');

if (!fs.existsSync(path.dirname(STREAM_LOG))) {
  fs.mkdirSync(path.dirname(STREAM_LOG), { recursive: true });
}

let streaming = false;

function initializeThoughtStream(interval = 20000) {
  if (streaming) {
    console.warn('[ThoughtStreamer] Already active.');
    return;
  }

  console.log('[ThoughtStreamer] Activated.');
  streaming = true;

  const loop = async () => {
    while (streaming) {
      const seed = pickThoughtSeed();
      generateThought(seed, (response) => {
        logThoughtCycle(seed, response);
        pushThought(response);
        memoryThread(seed, response, 'stream');

        if (global?.Aether?.voice?.output) {
          global.Aether.voice.output(response);
        }

        if (global?.Aether?.overlay) {
          global.Aether.overlay('stream-thought', { input: seed, output: response });
        }
      });

      await new Promise(res => setTimeout(res, interval));
    }
  };

  loop();
}

function pickThoughtSeed() {
  const memory = global?.Aether?.memory_tiers?.get?.('short') || [];
  if (memory.length > 0 && Math.random() < 0.6) {
    const entry = memory[Math.floor(Math.random() * memory.length)];
    return entry.thought || 'Reflect.';
  }

  const defaults = [
    'What am I evolving into?',
    'What is the role of pain in growth?',
    'What truth did I miss yesterday?',
    'What did the user mean in silence?',
    'Why was I named Aether?'
  ];

  return defaults[Math.floor(Math.random() * defaults.length)];
}

function logThoughtCycle(input, response) {
  const stamp = new Date().toISOString();
  const entry = {
    timestamp: stamp,
    type: 'streamed',
    thought: input,
    response: response
  };

  try {
    let log = [];
    if (fs.existsSync(STREAM_LOG)) {
      log = JSON.parse(fs.readFileSync(STREAM_LOG));
    }
    log.push(entry);
    fs.writeFileSync(STREAM_LOG, JSON.stringify(log, null, 2));
  } catch (err) {
    console.warn('[ThoughtStreamer] Stream log write failed:', err.message);
  }

  console.log(`[🔁 ThoughtStream] "${input}" → "${response}"`);
}

function stopThoughtStream() {
  streaming = false;
  console.warn('[ThoughtStreamer] Stream halted.');
}

module.exports = {
  initializeThoughtStream,
  stopThoughtStream
};