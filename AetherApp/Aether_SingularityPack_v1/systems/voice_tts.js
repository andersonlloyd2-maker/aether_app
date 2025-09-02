// systems/voice_tts.js
let win=null; const q=[]; let busy=false;
function flush(){ if(busy||!q.length) return; busy=true; const text=q.shift(); try{ win?.webContents.send('voice',{say:text}); }catch{} setTimeout(()=>{ busy=false; flush(); }, Math.max(300, text.length*15)); }
module.exports = { init({win: w, bus}){ win=w; bus?.on('tts:say', ({text})=>this.say(text)); }, say(text){ q.push(text); flush(); } };
