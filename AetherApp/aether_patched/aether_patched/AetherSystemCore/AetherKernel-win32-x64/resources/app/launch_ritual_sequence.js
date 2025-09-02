const glyphs = ['🜂', '🜁', '🜄', '🜃', '⟁'];
let i = 0;
const interval = setInterval(() => {
  process.stdout.write(`\r🔮 Charging Glyph Matrix: ${glyphs[i % glyphs.length]} `);
  i++;
  if (i >= 10) {
    clearInterval(interval);
    console.log("\n✨ Glyph Matrix Complete.");
  }
}, 200);