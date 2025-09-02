module.exports.init = function(cv) {
  if (!cv) {
    console.log('[webcam_input] opencv stub; skipping webcam.');
    return () => {};
  }
  console.log('[webcam_input] capturing frame…');
  // your real cv.VideoCapture(0) logic here…
};
