
export function launchConsoleUI(containerId = 'console') {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = '<div id="log" style="height:300px;overflow-y:auto;border:1px solid lime;margin-bottom:5px;"></div>' +
                        '<input id="cmdInput" type="text" style="width:80%;" placeholder="> Enter command..." />' +
                        '<button onclick="runCommand()">Run</button>';
                        
  window.runCommand = function() {
    const input = document.getElementById('cmdInput').value;
    const output = executeCommand(input);
    document.getElementById('log').innerHTML += `<div>> ${input}<br/>${output}</div>`;
  };
}

function executeCommand(cmd) {
  if (cmd === "status") return "Aether Core: ONLINE";
  if (cmd === "memory") return "Memory loaded: use recall() to access logs.";
  if (cmd.startsWith("speak ")) {
    const text = cmd.replace("speak ", "");
    if (window.speakText) window.speakText(text);
    return `Speaking: "${text}"`;
  }
  return `Unknown command: "${cmd}"`;
}
