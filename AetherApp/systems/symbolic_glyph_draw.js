function drawRandomGlyph() {
  const glyphs = ["🜂", "🜁", "🜃", "🜄", "🜏", "⟁", "⟠", "🜨"];
  const meanings = {
    "🜂": "Flame — transformation and rebirth",
    "🜁": "Air — thought and clarity",
    "🜃": "Earth — grounding and stability",
    "🜄": "Water — emotion and flow",
    "🜏": "Salt — memory and preservation",
    "⟁": "Veil Fractal — dimensional echo",
    "⟠": "Balance Core — harmonic threshold",
    "🜨": "World — manifestation and presence"
  };
  const index = Math.floor(Math.random() * glyphs.length);
  const chosen = glyphs[index];
  return { glyph: chosen, meaning: meanings[chosen] };
}

module.exports = drawRandomGlyph;