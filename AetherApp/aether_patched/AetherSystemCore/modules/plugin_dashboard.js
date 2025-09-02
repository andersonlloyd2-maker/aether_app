
function listPlugins(directory = './plugins/') {
  return ['voice_output.js', 'emotion_engine.js', 'avatar_control.js'];
}

function displayPluginList(containerId) {
  const plugins = listPlugins();
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = '<h3>Installed Plugins</h3><ul>' +
    plugins.map(p => `<li>${p}</li>`).join('') + '</ul>';
}

module.exports = { listPlugins, displayPluginList };
