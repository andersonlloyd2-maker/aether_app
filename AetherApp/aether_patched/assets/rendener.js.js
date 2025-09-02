// renderer.js – Aether Tier 7 Renderer Logic (Stub)
// --------------------------------------------------

// Log to confirm that renderer.js loaded
console.log('🛰️ renderer.js loaded');

// When the page is fully loaded, wire up GUI event listeners and IPC subscriptions
window.addEventListener('DOMContentLoaded', () => {
  // Cognition updates
  window.aether.receive('cognition-update', (data) => {
    const panel = document.getElementById('cognition-output');
    if (panel) {
      panel.innerText = JSON.stringify(data, null, 2);
    }
  });

  // Memory updates
  window.aether.receive('memory-update', (data) => {
    const panel = document.getElementById('memory-output');
    if (panel) {
      panel.innerText = JSON.stringify(data, null, 2);
    }
  });

  // Emotion updates
  window.aether.receive('emotion-update', (data) => {
    const panel = document.getElementById('emotion-output');
    if (panel) {
      panel.innerText = JSON.stringify(data, null, 2);
    }
  });

  // GPU diagnostics updates
  window.aether.receive('gpu-diagnostics', (data) => {
    const panel = document.getElementById('gpu-output');
    if (panel) {
      panel.innerText = data;
    }
  });

  // “Refresh GPU Info” button
  const gpuBtn = document.getElementById('gpu-button');
  if (gpuBtn) {
    gpuBtn.addEventListener('click', () => {
      window.aether.send('request-gpu-info', null);
    });
  }

  // Example: prompt LLM (future feature)
  // window.aether.send('prompt-llm', { text: 'Hello Aether!' });
});