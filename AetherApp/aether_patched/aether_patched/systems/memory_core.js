
let memoryStore = [];

module.exports = {
  init: () => console.log('[memory_core] Long-term memory active'),
  store: (entry) => {
    memoryStore.push({ entry, time: new Date().toISOString() });
    console.log('[memory_core] Entry stored:', entry);
  },
  recall: () => {
    console.log('[memory_core] Memory recall:', memoryStore);
    return memoryStore;
  }
};
