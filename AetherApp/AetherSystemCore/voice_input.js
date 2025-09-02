
export async function startVoiceRecognition(callback) {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.continuous = true;
  recognition.lang = 'en-US';

  recognition.onresult = function(event) {
    const transcript = event.results[event.results.length - 1][0].transcript.trim();
    callback(transcript);
  };

  recognition.onerror = function(event) {
    console.error("Voice error:", event.error);
  };

  recognition.start();
}
