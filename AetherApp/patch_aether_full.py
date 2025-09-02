import os
import re
import json
import shutil
import zipfile

# -----------------------------------------------------------------------------
# patch_aether_full.py
# Applies comprehensive fixes to the Aether Electron app:
# 1. Filters dynamic loader in runtime_lifecycle.js to only require .js modules
# 2. Updates package.json: sets ESM, adds missing dependencies, ensures start script
# 3. Strips comments from all .json files under project (skips node_modules)
# 4. Generates a preload.js exposing correct IPC channels
# 5. Copies static assets (.css, .html, .svg) into app root
# 6. Bundles the patched app into a zip
# -----------------------------------------------------------------------------

def strip_json_comments(text: str) -> str:
    # remove // comments and /* */
    pattern = re.compile(r"(?mx)//.*?$|/\*.*?\*/")
    return re.sub(pattern, '', text)


def apply_patch(project_dir: str):
    # 1. Patch runtime_lifecycle.js
    loader = os.path.join(project_dir, 'systems', 'runtime_lifecycle.js')
    if os.path.isfile(loader):
        code = open(loader, 'r', encoding='utf-8').read()
        patched = re.sub(
            r"fs\.readdirSync\(([^)]+)\)",
            r"fs.readdirSync(\1).filter(f=>f.endsWith('.js'))",
            code
        )
        if code != patched:
            open(loader, 'w', encoding='utf-8').write(patched)
            print(f"Patched loader: {loader}")

    # 2. Update package.json
    pkg_path = os.path.join(project_dir, 'package.json')
    pkg = json.load(open(pkg_path, 'r', encoding='utf-8'))
    # set ESM
    pkg['type'] = 'module'
    # ensure start script
    pkg.setdefault('scripts', {})['start'] = 'electron .'
    # add missing deps
    deps = pkg.setdefault('dependencies', {})
    deps.update({
        'chalk': '^5.3.0',
        'node-record-lpcm16': '^1.0.0'
    })
    json.dump(pkg, open(pkg_path, 'w', encoding='utf-8'), indent=2)
    print("Updated package.json")

    # 3. Strip comments from JSON (skip node_modules)
    for root, _, files in os.walk(project_dir):
        if 'node_modules' in root.split(os.sep):
            continue
        for f in files:
            if f.lower().endswith('.json'):
                path = os.path.join(root, f)
                text = open(path, 'r', encoding='utf-8').read()
                cleaned = strip_json_comments(text)
                open(path, 'w', encoding='utf-8').write(cleaned)
    print("Cleaned JSON comments")

    # 4. Generate preload.js
    mainjs = os.path.join(project_dir, 'main.js')
    mtext = open(mainjs, 'r', encoding='utf-8').read()
    m = re.search(r"preload: *path\.join\(__dirname,'([^)']+)'\)", mtext)
    if m:
        preload = os.path.join(project_dir, m.group(1))
        stub = """// Auto-generated preload
import { contextBridge, ipcRenderer } from 'electron';
contextBridge.exposeInMainWorld('electronAPI', {
  onLLM: cb => ipcRenderer.on('llm', (e,d)=>cb(d)),
  sendInput: cmd => ipcRenderer.send('user-command', cmd)
});
"""
        open(preload, 'w', encoding='utf-8').write(stub)
        print(f"Generated preload stub: {preload}")

    # 5. Copy static assets to root
    assets = ['style.css', 'index.html']
    for root, _, files in os.walk(project_dir):
        for f in files:
            if f.lower().endswith(('.css','.html','.svg')):
                src = os.path.join(root, f)
                dst = os.path.join(project_dir, f)
                if os.path.abspath(src) != os.path.abspath(dst):
                    shutil.copy2(src, dst)
                    print(f"Copied asset {f}")

    # 6. Create zip
    zip_name = os.path.join(project_dir, '..', 'aether_full_patch.zip')
    with zipfile.ZipFile(zip_name, 'w', zipfile.ZIP_DEFLATED) as zf:
        for root, dirs, files in os.walk(project_dir):
            # skip old node_modules
            if 'node_modules' in root.split(os.sep):
                continue
            for f in files:
                path = os.path.join(root, f)
                arc = os.path.relpath(path, os.path.dirname(project_dir))
                zf.write(path, arc)
    print(f"Created patch zip: {zip_name}")


if __name__ == '__main__':
    cwd = os.getcwd()
    print(f"Patching project at: {cwd}")
    apply_patch(cwd)