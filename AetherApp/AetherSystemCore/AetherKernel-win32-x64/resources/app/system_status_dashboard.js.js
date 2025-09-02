const fs = require('fs');

const files = [
  "launch_ritual_sequence.js",
  "mirror_mind_boot.json",
  "soulbind_echo_intro.mp3.txt",
  "aether_belief_system.json",
  "eidolon_merge_layer.json"
];

let passed = 0;
files.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file} loaded`);
    passed++;
  } else {
    console.log(`❌ ${file} missing`);
  }
});

console.log(`\n🧩 Status: ${passed}/${files.length} modules online`);