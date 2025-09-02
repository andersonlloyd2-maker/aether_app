// === renderer.js – Aether Consciousness UI Logic ===

window.addEventListener('DOMContentLoaded', () => {
  const outputDisplay   = document.getElementById('output');
  const emotionStatus   = document.getElementById('emotion');
  const commandInput    = document.getElementById('commandInput');
  const submitButton    = document.getElementById('submitCommand');
  const identityHeader  = document.getElementById('identity');

  let conversationLog = [];

  // 🧠 Listen for cognition signal
  window.electronAPI.onCognitionUpdate((cognition) => {
    appendToLog("🧠 Thought: " + cognition.summary);
  });

  // 🧬 Memory callback from system
  window.electronAPI.onMemoryUpdate((memory) => {
    appendToLog("📚 Memory: " + memory.snapshot);
  });

  // 💫 Emotional pulse update
  window.electronAPI.onEmotionUpdate((state) => {
    emotionStatus.textContent = `State: ${state.label}`;
    emotionStatus.style.color = state.color || '#e0b3ff';
  });

  // ⚙️ GPU diagnostics incoming
  window.electronAPI.onGpuDiagnostics((info) => {
    appendToLog("🔧 GPU Scan: " + info);
  });

  // 🔊 Transcription stream (if speech enabled)
  window.electronAPI.onVoiceTranscription((text) => {
    appendToLog("🗣️ You (voice): " + text);
  });

  // 🎨 SVG animation starter (used for visual modes)
  window.electronAPI.onAnimateSvg((params) => {
    console.log('Start visual FX with:', params);
    // [Optionally link this to animated emblem glow]
  });

  // 🤖 Response from LLM stream
  window.electronAPI.onLLMResponse((response) => {
    appendToLog("🤖 Aether: " + response.message);
    // Auto-scroll output to bottom
    outputDisplay.scrollTop = outputDisplay.scrollHeight;
  });

  // 👤 Voice or UI config packet (identity, avatar, etc)
  window.electronAPI.onVoiceConfig((cfg) => {
    if (cfg.identity) {
      identityHeader.textContent = cfg.identity;
    }
    appendToLog("🎛️ Voice/UX Config Loaded");
  });

  // 🔘 Handle manual input submit
  submitButton.addEventListener('click', () => {
    const userText = commandInput.value.trim();
    if (userText !== "") {
      appendToLog("🗨️ You: " + userText);
      window.electronAPI.sendUserCommand(userText);
      commandInput.value = '';
    }
  });

  // ⌨️ Enter key triggers send
  commandInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      submitButton.click();
    }
  });

  // 📜 Append log + render to output
  function appendToLog(message) {
    const timestamp = new Date().toLocaleTimeString();
    conversationLog.push(`[${timestamp}] ${message}`);
    if (conversationLog.length > 50) conversationLog.shift(); // keep recent 50
    outputDisplay.innerText = conversationLog.join('\n');

  / === Final Live Input Handler for Aether ===
window.sendToAether = function () {
  const inputBox = document.getElementById('commandInput');
  const inputText = inputBox.value.trim();

  if (!inputText) return;

  // Send command to backend
  window.electronAPI.sendCommand(inputText);

  // Optionally show user echo in the output
  const outputArea = document.getElementById('output');
  outputArea.innerText = `🧠 You: ${inputText}`;

  inputBox.value = '';
};
  }
 );