
function createToggleableIntelPanel() {
  const panel = document.getElementById('intel-panel');
  if (!panel) return;

  panel.innerHTML = '<strong>[AETHER INTEL STREAM]</strong><div id="intel-data">Waiting...</div>';
  panel.style.display = 'none';

  const btn = document.createElement('button');
  btn.id = 'intel-toggle-btn';
  btn.textContent = '🧠 Toggle Intelligence';
  btn.onclick = () => {
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
  };

  const target = document.getElementById('plugin-panel') || document.body;
  target.appendChild(btn);
}

function updateIntelStream(info = {}) {
  const box = document.getElementById('intel-data');
  if (box) {
    box.innerHTML = `
      Emotion: ${info.emotion}<br>
      Memory Match: ${info.memory}<br>
      Engine: ${info.engine}<br>
      Latency: ${info.latency} ms
    `;
  }
}

module.exports = {
  createToggleableIntelPanel: createToggleableIntelPanel,
  updateIntelStream: updateIntelStream
};
