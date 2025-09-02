#!/usr/bin/env python3
"""
Patch AetherApp/systems CommonJS conversion and stub missing files.
Usage: run from project root containing AetherApp folder.
"""

import os, re, json

# 1. Convert ES modules to CommonJS in systems files
systems_dir = os.path.join('AetherApp', 'systems')
for root, dirs, files in os.walk(systems_dir):
    for fname in files:
        if not fname.endswith('.js'):
            continue
        path = os.path.join(root, fname)
        text = open(path, 'r', encoding='utf-8').read()
        # import X from 'Y' => const X = require('Y');
        text = re.sub(r"import\s+([^\s]+)\s+from\s+['\"]([^'\"]+)['\"];?", 
                      "const \1 = require('\\2');", text)
        # export default Foo; => module.exports = Foo;
        text = re.sub(r"export\s+default\s+([\w_]+);?", 
                      "module.exports = \1;", text)
        # export {a, b} => module.exports = { a, b };
        text = re.sub(r"export\s+{([^}]+)};?", 
                      "module.exports = { \1 };", text)
        open(path, 'w', encoding='utf-8').write(text)
        print(f"Patched {path}")

# 2. Stub missing JSON config files
stubs = [
    ('AetherApp', 'codex_entry_002.json'),
    ('AetherApp', 'aether_sys_permissions.json'),
    ('AetherApp', 'auto_patch.json')
]
for folder, fname in stubs:
    full = os.path.join(folder, fname)
    if not os.path.exists(full):
        with open(full, 'w', encoding='utf-8') as f:
            json.dump({}, f)
        print(f"Created stub {full}")

# 3. Ensure audio_feed.js uses require
audio_js = os.path.join('AetherApp', 'systems', 'audio_feed.js')
if os.path.exists(audio_js):
    txt = open(audio_js, 'r', encoding='utf-8').read()
    txt = re.sub(r"import\s+([^\s]+)\s+from\s+['\"]node-record-lpcm16['\"];?",
                 "const \1 = require('node-record-lpcm16');", txt)
    open(audio_js, 'w', encoding='utf-8').write(txt)
    print("Patched audio_feed.js to CommonJS")

# 4. Rename .js to .cjs for runtime loader files (if needed)
rename_exts = ['bootstrap.js', 'cognition_loop.js', 'mutation_engine.js']
for fname in rename_exts:
    old = os.path.join('AetherApp', 'systems', fname)
    if os.path.exists(old):
        new = old[:-3] + '.cjs'
        os.rename(old, new)
        print(f"Renamed {old} → {new}")
