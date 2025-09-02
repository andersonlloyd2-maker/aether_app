// systems/voice_tts.js — queue + IPC; renderer may speak via Web Speech
let winRef=null; const q=[]; let busy=false;
function flush(){ if(busy||!q.length) return; busy=true; const text=q.shift(); try{ winRef?.webContents.send('voice',{say:text}); }catch{} setTimeout(()=>{ busy=false; flush(); }, Math.max(300, text.length*15)); }
module.exports = { init({win,bus}){ winRef=win; bus?.on('tts:say', ({text})=>this.say(text)); }, say(text){ q.push(text); flush(); } };
