
import { fetchFromRepo } from './modules/github_sync.js';
import { loadAllPlugins } from './modules/auto_loader.js';

// 🌐 Load a specific module from GitHub raw link (example)
export async function syncLiveModule(url) {
  const result = await fetchFromRepo(url);
  console.log("[Aether GitHub Sync]", result);
}

// 🔌 Auto-load all development plugins on startup
export function autoLoadDevPlugins() {
  const devPlugins = [
    './modules/voice_output.js',
    './modules/advanced_emotion_recognition.js',
    './modules/memory_engine.js',
    './modules/plugin_dashboard.js',
    './modules/dashboard_ui.js',
    './modules/sentient_loop.js'
  ];
  loadAllPlugins(devPlugins);
  console.log("[Aether Plugin Loader] Dev plugins auto-loaded.");
}

// ✅ Use these in renderer.js after DOM load or during init()
// Example:
// autoLoadDevPlugins();
// syncLiveModule("https://raw.githubusercontent.com/youruser/yourrepo/main/modules/new_module.js");
