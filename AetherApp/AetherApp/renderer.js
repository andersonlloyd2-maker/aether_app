// Renderer process
console.log('[renderer] initialized');
if (window.electronAPI) {
  window.electronAPI.receive('onLLMResponse', data => {
    console.log('LLM Response:', data);
  });
}
document.getElementById('sendBtn').addEventListener('click', () => {
  const input = document.getElementById('input').value;
  console.log('User input:', input);
});
