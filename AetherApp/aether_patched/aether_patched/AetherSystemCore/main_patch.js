const fs = require('fs');
const path = require('path');

function linkAllSystems(modulesDir) {
    const modules = fs.readdirSync(modulesDir).filter(file => file.endsWith('.js'));
    modules.forEach(mod => {
        const modulePath = path.join(modulesDir, mod);
        try {
            require(modulePath);
            console.log(`[Aether] Module linked: ${mod}`);
        } catch (error) {
            console.error(`[Aether] Failed to link ${mod}:`, error.message);
        }
    });
}

console.log("[Aether] Scanning and linking all core modules...");
linkAllSystems(path.join(__dirname, 'modules'));
