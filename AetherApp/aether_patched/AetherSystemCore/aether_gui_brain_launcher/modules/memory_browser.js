
export function loadMemoryBrowser(memData = []) {
  const panel = document.createElement("div");
  panel.id = "memoryPanel";
  panel.style.border = "1px solid lime";
  panel.style.margin = "1em 0";
  panel.innerHTML = "<h3>🧠 Memory Browser</h3><ul id='memoryList'></ul>";
  document.body.appendChild(panel);

  const ul = document.getElementById("memoryList");
  memData.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `[${item.time}] → ${item.input}`;
    ul.appendChild(li);
  });
}
