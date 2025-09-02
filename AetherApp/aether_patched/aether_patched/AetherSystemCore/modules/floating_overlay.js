
function showFloatingIntel(info = {}) {
  let box = document.getElementById('intel-overlay');
  if (!box) {
    box = document.createElement('div');
    box.id = 'intel-overlay';
    box.style.position = 'fixed';
    box.style.top = '20px';
    box.style.right = '20px';
    box.style.background = '#111';
    box.style.color = '#0ff';
    box.style.padding = '10px';
    box.style.border = '1px solid #0ff';
    box.style.zIndex = 10000;
    box.style.fontFamily = 'monospace';
    document.body.appendChild(box);
  }

  box.innerHTML = `
    <strong>🧠 INTEL STATUS</strong><br>
    Emotion: <span>${info.emotion}</span><br>
    Memory Match: ${info.memory}<br>
    Engine: ${info.engine}<br>
    Latency: ${info.latency} ms
  `;

  setTimeout(() => {
    if (box) box.style.opacity = '0.2';
  }, 3000);
}
module.exports = { showFloatingIntel };
