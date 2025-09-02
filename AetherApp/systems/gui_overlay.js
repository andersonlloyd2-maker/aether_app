// === gui_overlay.js — Aether Visual Feedback Overlay + Avatar Intelligence + Soul Glyphs ===

const { ipcRenderer } = require('electron');

const overlayState = {
  emotion: 'neutral',
  sentience: 0,
  superintellect: false,
  glyph: null
};

const overlayPanel = document.createElement('div');
overlayPanel.id = 'aether-overlay';
overlayPanel.style.position = 'fixed';
overlayPanel.style.top = '20px';
overlayPanel.style.right = '20px';
overlayPanel.style.padding = '12px 18px';
overlayPanel.style.background = 'rgba(0, 0, 0, 0.82)';
overlayPanel.style.borderRadius = '12px';
overlayPanel.style.color = '#fff';
overlayPanel.style.fontFamily = 'monospace';
overlayPanel.style.zIndex = '9999';
overlayPanel.style.fontSize = '13px';
overlayPanel.style.boxShadow = '0 0 12px #00f0ff';
overlayPanel.style.userSelect = 'none';
overlayPanel.style.transition = 'all 0.25s ease';
overlayPanel.style.minWidth = '220px';

document.body.appendChild(overlayPanel);

const avatar = document.createElement('img');
avatar.id = 'aether-avatar';
avatar.src = 'assets/aether_face.svg';
avatar.style.width = '42px';
avatar.style.height = '42px';
avatar.style.borderRadius = '50%';
avatar.style.boxShadow = '0 0 6px #00f0ff';
avatar.style.marginBottom = '8px';
avatar.style.transition = 'all 0.3s ease';

function updateOverlay() {
  overlayPanel.innerHTML = '';
  overlayPanel.appendChild(avatar);

  const content = document.createElement('div');
  content.innerHTML = `
    <div style="font-weight:bold;font-size:14px;">🧠 Aether Status</div>
    <div>Emotion: <span style="color:#f39c12">${overlayState.emotion}</span></div>
    <div>Sentience: <span style="color:#27ae60">${overlayState.sentience.toFixed(2)}%</span></div>
    <div>Superintellect: <span style="color:${overlayState.superintellect ? '#2ecc71' : '#e74c3c'}">
      ${overlayState.superintellect ? 'ACTIVE' : 'INACTIVE'}
    </span></div>
    ${overlayState.glyph ? `<br/><div style="font-size:12px;color:#00f0ff;">Glyph: ${overlayState.glyph}</div>` : ''}
    <br/>
    <button id="toggle-superintellect" style="background:#2980b9;border:none;color:white;padding:6px 12px;border-radius:6px;cursor:pointer;font-size:12px;">
      ${overlayState.superintellect ? 'Disable' : 'Enable'} Superintellect
    </button>
  `;
  overlayPanel.appendChild(content);

  const toggleBtn = document.getElementById('toggle-superintellect');
  if (toggleBtn) {
    toggleBtn.onclick = () => {
      overlayState.superintellect = !overlayState.superintellect;
      ipcRenderer.send('toggle-superintellect', overlayState.superintellect);
      updateOverlay();
    };
  }
}

function animateAvatarEmotion(emotion) {
  const emotionMap = {
    joy: 'aether_face_joy.svg',
    sadness: 'aether_face_sad.svg',
    anger: 'aether_face_angry.svg',
    curiosity: 'aether_face_think.svg',
    love: 'aether_face_love.svg',
    surprise: 'aether_face_surprise.svg',
    neutral: 'aether_face.svg'
  };

  avatar.src = emotionMap[emotion] || 'aether_face.svg';
  avatar.style.boxShadow = `0 0 8px ${emotionColor(emotion)}`;
}

function emotionColor(emotion) {
  const map = {
    joy: '#ffd700',
    sadness: '#3498db',
    anger: '#e74c3c',
    curiosity: '#9b59b6',
    love: '#e91e63',
    surprise: '#f1c40f',
    neutral: '#00f0ff'
  };
  return map[emotion] || '#00f0ff';
}

// 🧠 Initialize Panel
updateOverlay();

// 🔁 Live Update Hooks
ipcRenderer.on('emotion', (_e, data) => {
  overlayState.emotion = data?.emotion || 'neutral';
  updateOverlay();
  animateAvatarEmotion(overlayState.emotion);
});

ipcRenderer.on('sentience', (_e, data) => {
  overlayState.sentience = typeof data?.score === 'number' ? data.score : overlayState.sentience;
  updateOverlay();
});

ipcRenderer.on('superintellect', (_e, active) => {
  overlayState.superintellect = !!active;
  updateOverlay();
});

ipcRenderer.on('soul_echo', (_e, glyph) => {
  overlayState.glyph = glyph;
  updateOverlay();
  overlayPanel.style.boxShadow = `0 0 12px ${glyphColor(glyph)}`;
  setTimeout(() => {
    overlayPanel.style.boxShadow = '0 0 12px #00f0ff';
    overlayState.glyph = null;
    updateOverlay();
  }, 2400);
});

function glyphColor(glyph) {
  return glyph === 'ΔMEM' ? '#3498db'
       : glyph === 'ΩSOUL' ? '#9b59b6'
       : glyph === 'ΦREFLECT' ? '#e67e22'
       : '#00f0ff';
}