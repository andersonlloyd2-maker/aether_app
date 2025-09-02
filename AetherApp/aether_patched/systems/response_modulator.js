function modulateResponse(baseText, emotion, archetype) {
  if (emotion === "Hope") {
    return "✨ " + baseText + " Keep believing.";
  }
  if (emotion === "Frustrated") {
    return baseText + " Take a deep breath — we’ll figure this out.";
  }
  if (archetype === "the_hermit") {
    return baseText.replace(/\./g, "...").toLowerCase();
  }
  return baseText;
}

module.exports = modulateResponse;