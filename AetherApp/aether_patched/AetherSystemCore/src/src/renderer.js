window.addEventListener('DOMContentLoaded', () => {
  if (!window.aetherAPI || !window.aetherAPI.createAvatar) {
    console.error('aetherAPI is not available');
    return;
  }

  const avatar = window.aetherAPI.createAvatar('avatarCanvas');
  const emotionEl = document.getElementById('emotion');
  const memoryCountEl = document.getElementById('memoryCount');
  const knowledgeEl = document.getElementById('knowledgeStatus');
  const messagesDiv = document.getElementById('messages');
  const userInput = document.getElementById('user-input');
  const sendBtn = document.getElementById('send-btn');

  function refreshMetrics() {
    window.aetherAPI.getEmotion().then(em => { if (emotionEl) emotionEl.textContent = 'Emotion: ' + em; });
    window.aetherAPI.getMemory().then(cnt => { if (memoryCountEl) memoryCountEl.textContent = 'Memory Count: ' + cnt; });
    window.aetherAPI.getKnowledge().then(st => { if (knowledgeEl) knowledgeEl.textContent = 'Knowledge: ' + st; });
  }

  setInterval(() => avatar.render({}), 100);
  setInterval(refreshMetrics, 2000);

  sendBtn.addEventListener('click', () => {
    const text = userInput.value.trim();
    if (!text) return;
    const userDiv = document.createElement('div');
    userDiv.textContent = 'User: ' + text;
    messagesDiv.appendChild(userDiv);
    userInput.value = '';
    window.aetherAPI.sendToAI(text);
  });

  window.aetherAPI.onAIReply(reply => {
    const aiDiv = document.createElement('div');
    aiDiv.textContent = 'Aether: ' + reply;
    messagesDiv.appendChild(aiDiv);
    refreshMetrics();
  });
});
