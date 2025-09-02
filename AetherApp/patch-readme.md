# Aether Patch v1

## Files:
- package.json
- main.cjs
- fix-imports.js
- aether_sys_permissions.json
- codex_entry_002.json
- patch-readme.md

## Instructions:
1. Remove old modules and lockfile:
   ```powershell
   Remove-Item node_modules -Recurse -Force
   Remove-Item package-lock.json -Force
   ```
2. Copy these files to root of AetherApp.
3. Install dependencies:
   ```powershell
   npm install
   npx electron-rebuild --force
   ```
4. Convert ES modules:
   ```powershell
   npm run fix-imports
   ```
5. Start Aether:
   ```powershell
   npm start
   ```
