
export function createToggleableIntelPanel() {
  const div = document.createElement("div");
  div.id = "tonePanel";
  div.style.border = "1px dashed cyan";
  div.style.padding = "0.5em";
  div.style.margin = "0.5em 0";
  div.innerHTML = "<b>Tone:</b> Neutral";
  document.body.appendChild(div);
}

export function updateTone(tone) {
  const panel = document.getElementById("tonePanel");
  if (panel) panel.innerHTML = "<b>Tone:</b> " + tone;
}
