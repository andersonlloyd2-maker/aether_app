
const { summarizeLog } = require('./modules/session_logger.js');
const { replayLog } = require('./modules/replay_generator.js');

document.addEventListener('DOMContentLoaded', () => {
  const sumBtn = document.getElementById('summarize-log-btn');
  const sumBox = document.getElementById('summary-display');
  const repBtn = document.getElementById('replay-log-btn');
  const repBox = document.getElementById('replay-display');

  if (sumBtn) {
    sumBtn.onclick = () => {
      const summary = summarizeLog();
      sumBox.textContent = summary;
    };
  }

  if (repBtn) {
    repBtn.onclick = () => {
      const lines = replayLog();
      repBox.textContent = lines.join('\n\n');
    };
  }
});
