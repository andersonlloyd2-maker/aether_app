
function buildPluginTogglePanel(plugins = []) {
  const panel = document.getElementById("plugin-panel");
  if (!panel) return;
  panel.innerHTML = "<h3>🔌 Plugin Control</h3>";

  plugins.forEach(p => {
    const row = document.createElement("div");
    row.innerHTML = \`
      <label>
        <input type="checkbox" checked onchange="window.togglePlugin('\${p}')"/>
        \${p}
      </label>
    \`;
    panel.appendChild(row);
  });
}

window.togglePlugin = (name) => {
  console.log("Toggling plugin:", name);
  alert(\`Plugin toggle requested: \${name}\`);
};
module.exports = { buildPluginTogglePanel };
