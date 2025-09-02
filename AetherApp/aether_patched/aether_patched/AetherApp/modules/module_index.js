
module.exports = {
    modules: [
        { name: "memory_core", path: "./memory_core.js" },
        { name: "guardian_logic", path: "./aether_guardian_core.js" }
    ],
    autolink: function() {
        this.modules.forEach(m => {
            try {
                require(m.path);
                console.log("[Aether] Linked:", m.name);
            } catch (err) {
                console.warn("[Aether] Failed to link", m.name, err.message);
            }
        });
    }
};
