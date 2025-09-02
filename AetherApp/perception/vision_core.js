// perception/vision_core.js — webcam/ocr hooks (renderer should handle getUserMedia)
let win, trace, cfg;
module.exports = {
  init({ win: w, trace: t, cfg: c }){
    win=w; trace=t; cfg=c;
    t?.event('vision.status', { camera: 'renderer-managed', ocr: 'stub' });
  }
};
