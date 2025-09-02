// Core Patch Interface - Integrates previous patch logic into main event loop
module.exports = function patchAetherKernel(app, core) {
    core.guardian = require('./guardian_core');
    core.upgrader = require('./security_self_upgrade');
    core.bridge = require('./gui_sync_bridge');

    console.log('[Aether Kernel] Patch interface loaded.');
    core.guardian.init(app);
    core.upgrader.enable(core);
    core.bridge.hook(app, core);
};