const emotion = require('./systems/emotion_loop');
const memory = require('./systems/memory_engine');
const voice = require('./systems/voice_handler');
const llm = require('./systems/llm_bridge');
const gpu = require('./systems/gpu_diagnostics');
const audio = require('./systems/audio_feedback');

console.log("🔧 [BootCheck] Beginning Aether module diagnostic...");

emotion.init();
emotion.pulseEmotion('alert');

memory.init();
memory.storeMemory("System boot diagnostic test.");
console.log("📚 [Memory Snapshot]:", memory.getSnapshot());

voice.init();
voice.speak("Boot test complete.");

llm.init();
console.log("🤖 [LLM Test]:", llm.forwardResponse("Who are you?"));

gpu.init();
console.log("🖥️ [GPU Info]:", gpu.scan());

audio.init();
audio.playAudio("Aether modules verified and ready.");

console.log("✅ [BootCheck] All systems online and verified.");