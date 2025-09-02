
export function initAetherDashboard(containerId = 'aether-dashboard') {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = \`
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
      <div><h3>🧠 Memory Log</h3><pre id="memory-log" style="height: 150px; overflow-y: scroll; background: #111; color: #0f0; padding: 5px;"></pre></div>
      <div><h3>📶 Event Stack</h3><pre id="event-stack" style="height: 150px; overflow-y: scroll; background: #111; color: #0f0; padding: 5px;"></pre></div>
      <div><h3>🛰 Navigation</h3><div id="nav-status">Ready</div></div>
      <div><h3>🔐 Security</h3><div id="auth-status">Unauthenticated</div></div>
    </div>
  \`;
}

export function updateMemoryLog(entries) {
  const el = document.getElementById('memory-log');
  if (el) el.textContent = entries.join('\n');
}

export function updateEventStack(stack) {
  const el = document.getElementById('event-stack');
  if (el) el.textContent = stack.join('\n');
}

export function setNavStatus(text) {
  const el = document.getElementById('nav-status');
  if (el) el.textContent = text;
}

export function setAuthStatus(text) {
  const el = document.getElementById('auth-status');
  if (el) el.textContent = text;
}
