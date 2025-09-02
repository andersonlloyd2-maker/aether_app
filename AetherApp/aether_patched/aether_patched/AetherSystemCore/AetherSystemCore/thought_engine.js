--- a/ThoughtEngine_original/thought_engine.js
+++ b/AetherApp/AetherSystemCore/thought_engine.js
@@ -1,17 +1,31 @@
-// thought_engine.js (original)
-// ...existing code...
-const fs = require('fs');
-const path = require('path');
-const axios = require('axios');
-const KnowledgePipeline = require('./knowledge_pipeline');
-const MemoryStore = require('./memory_store');
+// thought_engine.js (patched to handle missing ./knowledge_pipeline gracefully)
+const fs = require('fs');
+const path = require('path');
+const axios = require('axios');

+let KnowledgePipeline;
+try {
+  // Attempt to load the real knowledge_pipeline if it exists
+  KnowledgePipeline = require('./knowledge_pipeline');
+} catch (importErr) {
+  console.warn('[thought_engine] Could not load ./knowledge_pipeline; using stub.');
+  // Fallback to a dummy stub that exports empty functions
+  KnowledgePipeline = {
+    ingestText: async () => {
+      console.warn('[knowledge_pipeline stub] ingestText() called.');
+      return null;
+    },
+    querySimilar: async () => {
+      console.warn('[knowledge_pipeline stub] querySimilar() called.');
+      return [];
+    }
+  };
+}

 const MemoryStore = require('./memory_store');
 const EmotionCore = require('./emotion_core');
 const AetherPulse = require('./aether_pulse');
