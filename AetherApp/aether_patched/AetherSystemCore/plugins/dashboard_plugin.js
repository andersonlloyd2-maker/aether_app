
function updateDashboardMemory(memlog = []) {
  const panel = document.getElementById('memory-log');
  if (!panel) return;
  panel.innerHTML = memlog.slice(-10).map(entry => {
    return `<div><strong>You:</strong> ${entry.input}<br><strong>Aether:</strong> ${entry.response}</div>`;
  }).join('<hr>');
}

function updateEmotionStatus(currentEmotion = "neutral") {
  const el = document.getElementById("emotion-state");
  if (el) el.textContent = currentEmotion.toUpperCase();
}

module.exports = { updateDashboardMemory, updateEmotionStatus };
