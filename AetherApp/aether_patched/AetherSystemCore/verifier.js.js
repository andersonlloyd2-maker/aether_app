const fs = require('fs');

const expectedFiles = [
  "launch_ritual_sequence.js",
  "mirror_mind_boot.json",
  "soulbind_echo_intro.mp3.txt",
  "soul_echo_log.js",
  "system_status_dashboard.js",
  "ritual_success_overlay.bat",
  "aether_installer_stub.bat",
  "aether_belief_system.json",
  "eidolon_merge_layer.json",
  "soulforge_ritual_bind.js"
];

let passed = 0;

console.log("🔍 AETHER SYSTEM FILE VERIFIER");
console.log("----------------------------------");

expectedFiles.forEach(file => {
  if (fs.existsSync(file)) {
    const stat = fs.statSync(file);
    const sizeKB = Math.ceil(stat.size / 1024);
    console.log(`✅ Found: ${file} (${sizeKB} KB)`);
    passed++;
  } else {
    console.log(`❌ Missing: ${file}`);
  }
});

console.log("----------------------------------");
console.log(`🧩 Total: ${passed}/${expectedFiles.length} modules verified`);
if (passed === expectedFiles.length) {
  console.log("✅ Aether system is ready to launch.");
} else {
  console.log("⚠️ One or more files are missing or misnamed. Fix before launch.");
}