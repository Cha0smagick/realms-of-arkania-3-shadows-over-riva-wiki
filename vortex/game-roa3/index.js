const path = require('path');
const { fs: vfs, util } = require('vortex-api');

const GAME_ID = 'realms-of-arkania-3';
const STEAMAPP_ID = '270760';
const GAME_NAME = 'Realms of Arkania 3: Shadows over Riva';
const EXEC = 'dosbox.exe';
const MANIFEST = 'roa3-mod.json';

function main(context) {
  context.registerGame({
    id: GAME_ID,
    name: GAME_NAME,
    mergeMods: true,
    queryPath: findGame,
    queryModPath: () => '.',
    executable: () => EXEC,
    requiredFiles: ['RIVA.EXE'],
    setup: prepareForModding,
    environment: { SteamAPPId: STEAMAPP_ID },
    details: { steamAppId: +STEAMAPP_ID },
  });

  context.registerInstaller('roa3-archive', 25, testSupported, installArchive);
  return true;
}

function findGame() {
  return util.steam.findByAppId(STEAMAPP_ID).then((game) => game.installationPath);
}

function prepareForModding() {
  return Promise.resolve();
}

function testSupported(files) {
  return Promise.resolve(files.length > 0);
}

function norm(p) {
  return p.replace(/\\/g, '/').replace(/^\.\//, '');
}

function commonRoot(files) {
  const parts = files.map((f) => norm(f).split('/')[0]);
  const first = parts[0];
  return parts.every((p) => p === first) ? first : null;
}

async function installArchive(files, destinationPath) {
  const list = files.map(norm);
  const manifestPath = list.find((f) => f.split('/').pop().toLowerCase() === MANIFEST);
  const instructions = [];

  if (manifestPath) {
    const raw = await vfs.readFileAsync(path.join(destinationPath, manifestPath), { encoding: 'utf8' });
    const manifest = JSON.parse(raw);
    const rules = (manifest.files || []).map((r) => ({
      from: norm(r.from).toLowerCase(),
      to: norm(r.to).replace(/\/$/, ''),
    }));
    for (const file of list) {
      if (file === manifestPath) continue;
      const low = file.toLowerCase();
      for (const rule of rules) {
        if (low === rule.from || low.startsWith(rule.from + '/')) {
          const rel = file.slice(rule.from.length).replace(/^\//, '');
          const dest = rel ? `${rule.to}/${rel}` : rule.to;
          instructions.push({ type: 'copy', source: file, destination: dest });
          break;
        }
      }
    }
    return { instructions };
  }

  const root = commonRoot(list);
  for (const file of list) {
    const stripped = root && file.startsWith(root + '/') ? file.slice(root.length + 1) : file;
    if (!stripped) continue;
    instructions.push({ type: 'copy', source: file, destination: stripped });
  }
  return { instructions };
}

module.exports = { default: main };
