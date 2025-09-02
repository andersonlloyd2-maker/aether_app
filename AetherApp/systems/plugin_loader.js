// plugin_loader.js — Fully implemented code for 4_plugins_extensions

const fs = require('fs');
const path = require('path');

function loadPlugins() {
  const pluginsDir = path.join(__dirname, '..', 'aether_plugins');

  if (!fs.existsSync(pluginsDir)) {
    console.warn('[PluginLoader] No plugin folder found at', pluginsDir);
    return;
  }

  const files = fs.readdirSync(pluginsDir).filter(f => f.endsWith('.js'));

  if (files.length === 0) {
    console.log('[PluginLoader] No plugins to load.');
    return;
  }

  console.log(`[PluginLoader] Loading ${files.length} plugin(s)...`);

  files.forEach(file => {
    try {
      const pluginPath = path.join(pluginsDir, file);
      const plugin = require(pluginPath);
      
      if (typeof plugin.init === 'function') {
        plugin.init(global.Aether);
        console.log(`[PluginLoader] Initialized plugin: ${file}`);
      } else {
        console.log(`[PluginLoader] Loaded plugin: ${file} (no init method)`);
      }
    } catch (err) {
      console.error(`[PluginLoader] Failed to load plugin: ${file}`, err);
    }
  });
}

module.exports = { loadPlugins };