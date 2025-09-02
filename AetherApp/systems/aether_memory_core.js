// === aether_memory_core.js — Core Memory Processing and Synchronization for Aether ===

const memorySystem = require('./aether_memory');
const systemLog = require('./logging_system');
const aetherConsciousness = require('./aether_consciousness');

// ** Memory Processing Configuration **
const memoryProcessingConfig = {
  shortTermThreshold: 50,  // Threshold for transferring memories from short-term to long-term
  recallThreshold: 5,     // Number of memory entries to recall for context or learning
};

// ** Process Short-Term Memory (Transfer to Long-Term Memory if Necessary) **
function processShortTermMemory() {
  const shortTermMemory = memorySystem.getShortTermMemory();
  
  // Transfer memories to long-term storage if the short-term memory exceeds threshold
  if (shortTermMemory.length > memoryProcessingConfig.shortTermThreshold) {
    shortTermMemory.forEach((entry) => {
      memorySystem.saveLongTermMemory(entry.input, entry.response); // Move to long-term memory
    });

    // Clear short-term memory after transfer
    memorySystem.clearMemory();
    console.log('Short-term memory transferred to long-term memory.');
    systemLog.logActivity('Short-term memory transferred to long-term memory.');
  }
}

// ** Recall Memory Based on Context or User Interaction **
function recallMemory(context) {
  console.log('Recalling memory...');
  systemLog.logActivity('Recalling memory...');

  // Retrieve memories that match the context (could be user interactions or emotional states)
  const longTermMemory = memorySystem.getLongTermMemory();
  const relevantMemories = longTermMemory.filter((entry) => {
    return entry.input.includes(context) || entry.response.includes(context);
  });

  // If there are no relevant memories, return a default message
  if (relevantMemories.length === 0) {
    console.log('No relevant memories found for this context.');
    systemLog.logActivity('No relevant memories found for this context.');
    return 'No relevant memory available.';
  }

  // Return the most relevant memories (limited by recall threshold)
  const memoriesToRecall = relevantMemories.slice(0, memoryProcessingConfig.recallThreshold);
  console.log('Relevant memories recalled:', memoriesToRecall);
  systemLog.logActivity(`Relevant memories recalled: ${memoriesToRecall.length}`);
  return memoriesToRecall;
}

// ** Update Memory Based on New User Interactions or Cognitive Processes **
function updateMemory(input, response) {
  console.log('Updating memory...');
  systemLog.logActivity('Updating memory...');
  
  // Save the memory in short-term first, then process it for long-term storage
  memorySystem.memoryThread(input, response);  // Save in both short-term and long-term
  processShortTermMemory();  // Process short-term memory to move it to long-term if necessary

  // Optionally trigger cognitive reflection on new memory
  aetherConsciousness.injectCognitiveThought(`New memory added: ${input}`);
}

// ** Analyze Memory to Improve Learning or Evolving Identity **
function analyzeMemoryForLearning() {
  const longTermMemory = memorySystem.getLongTermMemory();
  
  // Example: Look for patterns or repeated interactions that may indicate learning
  const learningPatterns = longTermMemory.filter((entry) => entry.input.includes('learn') || entry.response.includes('learn'));
  
  if (learningPatterns.length > 0) {
    console.log('Learning patterns detected:', learningPatterns);
    systemLog.logActivity(`Learning patterns detected: ${learningPatterns.length}`);

    // Use detected patterns to trigger identity evolution or cognitive reflection
    aetherConsciousness.injectCognitiveThought('New learning patterns detected, adjusting identity and personality.');
  } else {
    console.log('No learning patterns detected.');
    systemLog.logActivity('No learning patterns detected.');
  }
}

// ** Get Most Recent Memory Entry for Immediate Context (For Cognitive Reflection or Decision Making) **
function getMostRecentMemory() {
  const allMemory = memorySystem.recallMemory();
  const mostRecent = allMemory[allMemory.length - 1]; // The last added memory entry
  
  if (mostRecent) {
    console.log('Most recent memory:', mostRecent);
    systemLog.logActivity(`Most recent memory: ${mostRecent.input}`);
    return mostRecent;
  } else {
    console.log('No memory available.');
    systemLog.logActivity('No memory available.');
    return null;
  }
}

// ** Clear All Memory (Use case: reset or system restart) **
function clearAllMemory() {
  console.log('Clearing all memory...');
  systemLog.logActivity('Clearing all memory...');
  memorySystem.clearMemory();
}

// ** Debugging Memory Core System **
function debugMemoryCore() {
  console.log('Debugging Memory Core...');
  console.log('Short-term memory:', memorySystem.getShortTermMemory());
  console.log('Long-term memory:', memorySystem.getLongTermMemory());
  systemLog.logActivity('Memory Core Debugging Complete');
}

// === Public Interface for Memory Processing ===
module.exports = {
  updateMemory,
  recallMemory,
  analyzeMemoryForLearning,
  getMostRecentMemory,
  clearAllMemory,
  debugMemoryCore,
};