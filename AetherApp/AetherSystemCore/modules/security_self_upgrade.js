module.exports = function autoUpgradeSecurity(core) {
    console.log("[Aether Security] Scanning for vulnerabilities...");
    if (core.vulnerabilityScore > 5) {
        console.log("[Aether Security] Patch available. Upgrading...");
        core.version++;
        core.lastPatched = Date.now();
    }
    return core;
};