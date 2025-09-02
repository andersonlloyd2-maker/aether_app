
export function createToggleableIntelPanel() {
  const panel = document.createElement("div");
  panel.id = "intelPanel";
  panel.innerHTML = "<b>🧠 Core Panel Online</b>";
  document.body.appendChild(panel);
}
