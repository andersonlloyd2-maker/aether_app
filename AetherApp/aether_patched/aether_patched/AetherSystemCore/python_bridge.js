const { spawn } = require('child_process');

const scriptPath = process.argv[2];
if (scriptPath) {
  const process = spawn('python', [scriptPath]);

  process.stdout.on('data', data => {
    console.log(`[Aether Python]: ${data}`);
  });

  process.stderr.on('data', data => {
    console.error(`[Aether Error]: ${data}`);
  });

  process.on('close', code => {
    console.log(`[Aether Python exited]: ${code}`);
  });
}