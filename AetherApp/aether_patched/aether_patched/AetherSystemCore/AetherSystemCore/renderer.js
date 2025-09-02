// File: AetherSystemCore/renderer.js

// Chat IPC
const chatInput = document.getElementById('chat-input');
const chatSendBtn = document.getElementById('chat-send');
const chatOutput = document.getElementById('chat-output');

chatSendBtn.addEventListener('click', () => {
  const text = chatInput.value.trim();
  if (!text) return;
  chatOutput.innerText = 'Thinking...';
  window.aetherAPI.send('chat-request', text);
});

// Receive chat responses
window.aetherAPI.receive('chat-response', (reply) => {
  chatOutput.innerText = reply;
});

// Memory Store IPC
const memKeyInput = document.getElementById('mem-key');
const memValueInput = document.getElementById('mem-value');
const memSaveBtn = document.getElementById('mem-save');
const memGetBtn = document.getElementById('mem-get');
const memOutput = document.getElementById('mem-output');

memSaveBtn.addEventListener('click', () => {
  const key = memKeyInput.value.trim();
  const val = memValueInput.value.trim();
  if (!key || !val) return;
  window.aetherAPI.send('memory-save', { type: key, content: val });
});

window.aetherAPI.receive('memory-saved', (savedKey) => {
  memOutput.innerText = savedKey
    ? `Saved as ${savedKey}`
    : 'Error saving memory';
});

memGetBtn.addEventListener('click', () => {
  const query = memKeyInput.value.trim();
  if (!query) return;
  window.aetherAPI.send('memory-get', query);
});

window.aetherAPI.receive('memory-data', (records) => {
  if (records.length === 0) {
    memOutput.innerText = 'No matching memories found';
  } else {
    memOutput.innerText = JSON.stringify(records, null, 2);
  }
});

// GPU Diagnostics IPC
const gpuBtn = document.getElementById('gpu-refresh');
const gpuOutput = document.getElementById('gpu-output');

gpuBtn.addEventListener('click', () => {
  gpuOutput.innerText = 'Awaiting GPU info...';
  window.aetherAPI.send('pulse-get');
});

window.aetherAPI.receive('pulse-response', (data) => {
  gpuOutput.innerText = JSON.stringify(data, null, 2);
});
