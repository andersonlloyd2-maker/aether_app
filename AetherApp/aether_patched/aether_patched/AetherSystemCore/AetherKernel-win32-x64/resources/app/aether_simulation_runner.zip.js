console.log("🧠 Running full Aether simulation...");

const { exec } = require('child_process');

exec('node memory/seed_memory.js', (err, stdout, stderr) => {
    if (err) {
        console.error("Seed Memory Error:", stderr);
        return;
    }
    console.log(stdout);
    console.log("✅ Simulation complete. All systems go.");
});
