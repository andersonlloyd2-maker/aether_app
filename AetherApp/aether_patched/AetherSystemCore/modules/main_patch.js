
// main_patch.js
const { scanModules } = require('./module_index.js');
const { writePatch } = require('./file_patch_engine.js');
const { requestPermission } = require('./self_permission_handler.js');

function linkAllSystems() {
    const modules = scanModules(__dirname);
    console.log("[Aether] Modules scanned:", modules);

    if (requestPermission("auto-update")) {
        Object.keys(modules).forEach(mod => {
            const note = `// ${mod} last confirmed: ${new Date().toISOString()}\n`;
            const patch = note + fs.readFileSync(modules[mod].path, 'utf8');
            writePatch(modules[mod].path, patch);
        });
    }
}

linkAllSystems();
