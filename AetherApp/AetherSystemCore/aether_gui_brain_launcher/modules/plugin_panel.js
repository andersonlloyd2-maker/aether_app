
export function createPluginManager(modules = []) {
  const panel = document.createElement("div");
  panel.id = "pluginTogglePanel";
  panel.style.border = "1px solid yellow";
  panel.style.marginTop = "1em";
  panel.innerHTML = "<h3>🧩 Plugin Manager</h3>";
  modules.forEach(mod => {
    const row = document.createElement("div");
    row.innerHTML = \`<input type='checkbox' id='\${mod}' checked> \${mod}\`;
    panel.appendChild(row);
  });
  document.body.appendChild(panel);
}
