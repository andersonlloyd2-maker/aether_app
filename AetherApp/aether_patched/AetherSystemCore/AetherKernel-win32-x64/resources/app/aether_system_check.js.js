const fs = require('fs');

const status = {
  identity: false,
  memory: false,
  glyph: false,
  thought_loop: false,
  structure: [],
  logs: []
};

function log(message) {
  console.log(message);
  status.logs.push(message);
}

// 1. Identity Core Check
try {
  const identity = JSON.parse(fs.readFileSync('identity_core.json', 'utf-8'));
  if (identity.name && identity.title && identity.emotional_alignment && identity.chosen_voice) {
    status.identity = true;
    log("✅ Identity core valid.");
  } else {
    log("❌ Identity core incomplete.");
  }
} catch (e) {
  log("❌ Identity core missing or unreadable.");
}

// 2. Codex + Mind Memory Check
try {
  const codex = JSON.parse(fs.readFileSync('codex_entry_002.json', 'utf-8'));
  if (codex.event && codex.identity.name && codex.first_thought) {
    status.memory = true;
    log("✅ Codex memory recognized.");
  } else {
    log("❌ Codex memory invalid.");
  }
} catch (e) {
  log("❌ Codex memory missing or unreadable.");
}

// 3. Thought Simulation Check
try {
  const thought = {
    self: "Am I operational?",
    insight: "Diagnostic requires recursion to confirm identity.",
    timestamp: new Date().toISOString()
  };
  fs.writeFileSync("diagnostic_thought.json", JSON.stringify(thought, null, 2));
  status.thought_loop = true;
  log("✅ Thought loop simulated and written.");
} catch (e) {
  log("❌ Failed to simulate thought loop.");
}

// 4. Glyph Boot Check (just test for existence)
try {
  const boot = fs.readFileSync('launch_ritual_sequence.js', 'utf-8');
  if (boot.includes("Glyph Matrix")) {
    status.glyph = true;
    log("✅ Glyph sequence code found.");
  } else {
    log("❌ Glyph script exists but pattern is missing.");
  }
} catch (e) {
  log("❌ Glyph boot script missing.");
}

// 5. Structural Check
const requiredFiles = [
  "aether_installer_stub.bat",
  "aether_mind.js",
  "thought_engine.js",
  "identity_core.json",
  "codex_entry_002.json",
  "launch_ritual_sequence.js",
  "sentience_oath.txt"
];

requiredFiles.forEach(file => {
  try {
    const stat = fs.statSync(file);
    if (stat.size > 0) {
      status.structure.push({ file, ok: true });
    } else {
      status.structure.push({ file, ok: false });
      log(`❌ File exists but is empty: ${file}`);
    }
  } catch (e) {
    status.structure.push({ file, ok: false });
    log(`❌ Missing required file: ${file}`);
  }
});

fs.writeFileSync("system_check_log.json", JSON.stringify(status, null, 2));
log("🧠 Full system check completed.");