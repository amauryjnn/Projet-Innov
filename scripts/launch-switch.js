const fs = require('fs');
const path = require('path');

const configPath = path.join(__dirname, '..', '.launch-config.json');
const modeArg = (process.argv[2] || '').toLowerCase();

const validModes = {
  on: 'on',
  off: 'off',
};

function readCurrentMode() {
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

function writeMode(mode) {
  const payload = {
    webLaunchSwitch: mode,
    updatedAt: new Date().toISOString(),
    notes: {
      off: 'Web local uniquement (localhost, pas de reseau)',
      on: 'Web local + reseau LAN avec QR code',
    },
  };

  fs.writeFileSync(configPath, JSON.stringify(payload, null, 2), 'utf8');
}

if (!modeArg || modeArg === 'status') {
  const currentMode = readCurrentMode();
  console.log(`Switch actuel: ${currentMode.toUpperCase()}`);
  if (currentMode === 'off') {
    console.log('Mode OFF: lancement web local uniquement (localhost).');
  } else {
    console.log('Mode ON: lancement web local + reseau LAN avec QR code.');
  }
  process.exit(0);
}

if (!Object.prototype.hasOwnProperty.call(validModes, modeArg)) {
  console.error('Mode invalide. Utilise: on, off, status');
  process.exit(1);
}

const mode = validModes[modeArg];
writeMode(mode);

console.log(`Switch mis a jour: ${mode.toUpperCase()}`);
if (mode === 'off') {
  console.log('Lancement cible: ordinateur local uniquement (localhost).');
} else {
  console.log('Lancement cible: ordinateur local + reseau LAN + QR code.');
}
