
const ws = new WebSocket('ws://localhost:8765');

ws.onmessage = function(event) {
  const data = JSON.parse(event.data);
  const box = document.getElementById('responseBox');
  if (box) {
    box.innerHTML += `
      <div>
        <strong>📥 Command:</strong> ${data.input}<br>
        <strong>💬 Aether:</strong> ${data.response}<br>
        <strong>🧠 Emotion:</strong> ${data.emotion}
      </div><hr>`;
    box.scrollTop = box.scrollHeight;
  }
};

ws.onopen = () => console.log("[GUI] Connected to Aether brain");
