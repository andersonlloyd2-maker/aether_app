const EmotionCore = require('../src/modules/emotion_core');
const KnowledgePipeline = require('../src/modules/knowledge_pipeline');
const MemoryManager = require('../src/modules/memory_manager');

test('EmotionCore instantiates and returns emotion', () => {
  const ec = new EmotionCore();
  expect(typeof ec.currentEmotion()).toBe('string');
});

test('KnowledgePipeline instantiates and returns status', () => {
  const kp = new KnowledgePipeline();
  expect(typeof kp.status()).toBe('string');
});

test('MemoryManager can add and retrieve messages', () => {
  const mm = new MemoryManager();
  mm.addMessage('user', 'hello');
  const hist = mm.getHistory();
  expect(hist.some(item => item.content === 'hello')).toBe(true);
});
