
export function loadARControls() {
  const div = document.createElement("div");
  div.id = "arControlBar";
  div.style.position = "fixed";
  div.style.bottom = "0";
  div.style.width = "100%";
  div.style.background = "rgba(0,0,0,0.85)";
  div.style.color = "lime";
  div.style.padding = "0.5em";
  div.style.fontSize = "1.2em";
  div.style.textAlign = "center";
  div.innerHTML = "📱 AETHER MOBILE LINK ACTIVE";
  document.body.appendChild(div);
}
