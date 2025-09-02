// preload.js — Singularity v1 bridge
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('Aether', {
  // chat & llm
  ask: (p) => ipcRenderer.invoke('llm:ask', p),
  talk: (t) => ipcRenderer.invoke('simulate-voice', t),
  onToken: (cb) => ipcRenderer.on('llm:token', (_e, tok)=>cb(tok)),
  onLog: (cb) => ipcRenderer.on('log', (_e, m)=>cb(m)),
  onVoice: (cb) => ipcRenderer.on('voice', (_e, m)=>cb(m)),

  // config
  getConfig: () => ipcRenderer.invoke('config:get'),
  setConfig: (p) => ipcRenderer.invoke('config:set', p),

  // memory & graph
  searchMemory: (q)=>ipcRenderer.invoke('memory:search', q),
  getGraph: ()=>ipcRenderer.invoke('graph:get'),
  queryGraph: (q)=>ipcRenderer.invoke('graph:query', q),

  // tools
  listTools: ()=>ipcRenderer.invoke('tools:list'),
  execTool: (name,args)=>ipcRenderer.invoke('tools:execute', {name,args}),

  // approvals
  listApprovals: ()=>ipcRenderer.invoke('approval:list'),
  resolveApproval: (id, allow)=>ipcRenderer.invoke('approval:resolve', {id, allow}),

  // autonomy & agents
  addGoal: (g)=>ipcRenderer.invoke('goal:add', g),
  listGoals: ()=>ipcRenderer.invoke('goal:list'),
  enableAutonomy: (on)=>ipcRenderer.invoke('goal:enable', on),
  runAgent: (task)=>ipcRenderer.invoke('agent:run', task),
});
