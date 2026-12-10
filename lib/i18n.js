// Interface texts. Works in the page and in the worker (no DOM here). Static
// texts in index.html name their key with data-i18n (plain text) or
// data-i18n-html (our own text with markup). Adapted from SSX3NX-installer,
// itself from defjam-sw-installer (R-drg) and the-simpsons-game-nx-installer.
// English only for now: another language is one more entry in LANGUAGES and TEXTS.

export const LANGUAGES = [
  { code: 'en', name: 'English', short: 'EN' },
];

const A = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
const REPO = 'https://github.com/sBananz/nflstreet2';
const README = `${REPO}#playing`;
const SSX3NX = A('https://github.com/sBananz/SSX3NX', 'SSX3NX');
const XBOXRECOMP = A('https://github.com/sp00nznet/xboxrecomp', 'xboxrecomp');
const SPOON = A('https://github.com/sp00nznet', 'sp00nznet');
const OPENTRICKYNX = A('https://github.com/DevCrashDay/OpenTrickyNX', 'OpenTrickyNX');
const DEVCRASHDAY = A('https://github.com/DevCrashDay', 'DevCrashDay');
const SSX3RECOMP = A('https://github.com/koenhendriks/SSX3-recomp', 'SSX3-recomp');
const KOEN = A('https://github.com/koenhendriks', 'Koen Hendriks');
const XEMU = A('https://github.com/xemu-project/xemu', 'xemu');
const LIBNX = A('https://github.com/switchbrew/libnx', 'libnx');
const DKP = A('https://devkitpro.org', 'devkitPro');
const SDL = A('https://www.libsdl.org', 'SDL');
const MESA = A('https://www.mesa3d.org', 'Mesa');
const DEFJAM = A('https://github.com/R-drg/defjam-sw-installer', 'defjam-sw-installer');
const NFSMW = A('https://github.com/StevensND/nfsmw-nx-installer', 'nfsmw-nx-installer');

const TEXTS = {
  en: {
    lead:
      'Makes the <strong>Nintendo Switch</strong> package of <strong>NFL Street 2</strong> from your own ' +
      '<strong>PAL (European) Xbox</strong> copy. Everything runs in <strong>this browser</strong>: your game files are never uploaded.',
    languageBar: 'Language',
    step1: '1. Choose your game',
    formatIso: 'Disc image (.iso)',
    formatFolder: 'Game folder',
    formatHint:
      'A full disc dump or an xiso both work. For the <strong>game folder</strong>, select the folder that contains ' +
      '<code>default.xbe</code> and the disc\'s <code>DATA</code> folder.',
    nothingChosen: 'Nothing chosen yet.',
    chosenFile: '{name} ({size})',
    chosenFolder: '{name}: {count} files ({size})',
    chosenFolderOne: '{name}: 1 file ({size})',
    step2: '2. Create the package',
    step2First: 'Installing for the first time (about 1.8 GB):',
    create: 'Create NFLS2NX.zip',
    step2Update: 'Already installed, and you only want the new version (<code>NFLS2NX.nro</code>, README and licences; your settings and saves stay):',
    createUpdate: 'Create NFLS2NX-update.zip',
    step3: '3. Copy it to the Switch',
    step3Extract:
      'Extract the downloaded <code>.zip</code> to the <strong>root of the SD card</strong>: you get ' +
      '<code>sdmc:/switch/nfls2nx/</code>. Leave about 5.2 GB free besides: the game makes its save space there on the first start.',
    step3Start:
      'Hold <strong>R</strong> while starting any installed game to open the <strong>Homebrew Menu</strong> (the Album does ' +
      'not give it enough memory), then start <strong>NFL Street 2 (NFLS2NX)</strong>. Settings are in ' +
      `<code>NFL Street 2 env.txt</code>. More in the ${A(README, 'README')}.`,
    checking: 'Checking your game…',
    supported: 'Supported: the PAL (European) release',
    executableOnly:
      'Supported, but the disc\'s DATA folder is missing or incomplete: choose the whole game to create the full package. ' +
      'The update package only needs default.xbe.',
    wrongRelease:
      'This is NFL Street 2, but not the release this port is made for, so it cannot run it. Only the PAL (European) ' +
      'Xbox release is supported. If you think yours is that disc, it may be damaged or modified; include this code in a report:',
    notGame: 'This does not look like NFL Street 2 for the original Xbox.',
    gameName: 'NFL Street 2',
    notIso: 'Not an Xbox disc image',
    notComplete: 'Not a complete game',
    noExecutable: 'default.xbe was not found: choose the disc image, or the folder that contains default.xbe and the DATA folder.',
    incomplete: 'The disc\'s DATA folder was not found: choose the whole game (the disc image, or the folder with default.xbe and DATA).',
    notSupported: 'this copy of the game is not the supported release (code {hash}).',
    downloadingBuild: 'Downloading NFLS2NX…',
    downloadFailed: 'could not download {url} (HTTP {status}). Check your connection and try again.',
    buildMismatch: 'the downloaded program is not the expected one. Reload the page and try again.',
    logRelease: 'Your copy: NFL Street 2, {edition}.',
    logUpdate: 'Update package: the game files, your settings and your saves are not touched.',
    readingFiles: 'Reading your game…',
    copied: 'Copied {path}',
    done: 'Package complete.',
    noStreaming: 'this browser window cannot save large downloads. Use a normal (not private) window of Chrome, Edge or Firefox.',
    downloadStarted: 'Download started ({size}). Keep this page open until it finishes.',
    finished: 'Finished in {seconds} s.',
    error: 'Error: {message}',
    cancelled: 'the download was cancelled',
    sourceCode: 'Source code',
    installerSource: 'Installer source',
    credits:
      `Built from ${SSX3NX}, NBASV2NX and STREETV3NX (the Switch runtime and Vulkan renderer), on the ${XBOXRECOMP} toolkit by ${SPOON}, ` +
      `${OPENTRICKYNX} by ${DEVCRASHDAY} (the Switch platform layer) and ${SSX3RECOMP} by ${KOEN}, with code from ` +
      `${XEMU}. Runs on ${LIBNX} and ${DKP}, ${SDL} and ${MESA}. This page is adapted from the NBASV2NX installer, after the SSX3NX one, ` +
      `itself from ${DEFJAM} by R-drg and ${NFSMW} by StevensND (GPL-3.0).`,
    legal:
      'NFL Street is a trademark of Electronic Arts; NFL Street 2 © 2004 Electronic Arts Inc., developed by EA Tiburon. NFL team names and logos are trademarks of the NFL and its teams. NFLS2NX is an unofficial fan project and is not affiliated with, endorsed or sponsored by Electronic Arts, EA Tiburon, the NFL, Nintendo or Microsoft. Nintendo Switch is a trademark of Nintendo; Xbox is a trademark of Microsoft. This site does not host or distribute disc images, game data or the original game executable: your disc image or game folder is read only inside your browser, is never uploaded, and its files are copied straight into the zip saved on your computer. You need your own legally obtained copy of the game.',
  },
};

let current = 'en';

export function setLanguage(code) {
  current = TEXTS[code] ? code : 'en';
}

export function getLanguage() {
  return current;
}

// The saved choice, else the first browser language we have, else English.
export function preferredLanguage(saved) {
  if (saved && TEXTS[saved]) {
    return saved;
  }
  const wanted = (typeof navigator !== 'undefined' && navigator.languages) || [];
  for (const tag of wanted) {
    if (TEXTS[tag]) {
      return tag;
    }
    const base = tag.split('-')[0];
    if (TEXTS[base]) {
      return base;
    }
  }
  return 'en';
}

export function t(key, vars = {}) {
  const text = (TEXTS[current] && TEXTS[current][key]) ?? TEXTS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
}

export function formatSize(bytes) {
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${value.toFixed(unit ? 1 : 0)} ${units[unit]}`;
}

export const KEYS = Object.keys(TEXTS.en);
export const ALL_TEXTS = TEXTS;
