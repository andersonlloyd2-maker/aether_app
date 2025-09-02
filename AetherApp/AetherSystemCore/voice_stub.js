export async function speakText(text) {
  console.log('[Voice] (stub) speak:', text);
  alert('Voice speak (not implemented)');
}

export async function listen() {
  console.log('[Voice] (stub) listen requested');
  alert('Voice listen (not implemented)');
  return 'User said: (stub audio)';
}
