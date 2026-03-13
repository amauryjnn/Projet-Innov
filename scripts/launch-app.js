const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const configPath = path.join(__dirname, '..', '.launch-config.json');

function getMode() {
  if (!fs.existsSync(configPath)) {
    return 'off';
  }

  try {
    const raw = fs.readFileSync(configPath, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed.webLaunchSwitch === 'on' ? 'on' : 'off';
  } catch {
    return 'off';
  }
}

const mode = getMode();
const expoArgs = mode === 'on'
  ? ['expo', 'start', '--web', '--lan']
  : ['expo', 'start', '--web', '--localhost'];

console.log(`Mode detecte: ${mode.toUpperCase()}`);
if (mode === 'off') {
  console.log('Demarrage web local uniquement (localhost, sans reseau).');
} else {
  console.log('Demarrage web local + reseau LAN avec QR code.');
}

const child = spawn('npx', expoArgs, {
  cwd: path.join(__dirname, '..'),
  stdio: 'inherit',
  shell: true,
});

child.on('exit', (code) => {
  process.exit(code || 0);
});
