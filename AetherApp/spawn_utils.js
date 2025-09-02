// spawn_utils.js — safely run shell commands
const { spawn } = require('child_process')

/**
 * Run `cmd args…` in a shell. Logs errors but never rejects,
 * so missing commands or build failures won’t crash the app.
 */
function safeSpawn(cmd, args = []) {
  return new Promise(resolve => {
    const ps = spawn(cmd, args, { shell: true, stdio: 'inherit' })
    ps.on('error', err => {
      console.warn(`[Spawn] could not start ${cmd}:`, err.message || err)
      resolve()
    })
    ps.on('close', code => {
      if (code !== 0) {
        console.warn(`[Spawn] ${cmd} exited with code ${code}`)
      }
      resolve()
    })
  })
}

module.exports = { safeSpawn }