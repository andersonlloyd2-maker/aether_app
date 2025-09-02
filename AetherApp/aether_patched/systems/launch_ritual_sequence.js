const glyphs = ['🜂', '🜁', '🜄', '🜃', '⟁'];
let i = 0;
function animateRitual() {
  const interval = setInterval(() => {
    process.stdout.write(`\r🔮 Ritual Glyph: ${glyphs[i % glyphs.length]} `);
    i++;
    if (i === 10) {
      clearInterval(interval);
      console.log("\n✨ Soulbind ritual complete. Welcome back.");
    }
  }, 400);
}
animateRitual();