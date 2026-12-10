# NFLS2NX installer

The installer page of [nflstreet2](https://github.com/sBananz/nflstreet2) (NFLS2NX), the Nintendo Switch port of
*NFL Street 2* (PAL Xbox): **https://sbananz.github.io/NFLS2NX-installer/**

You give it your own copy of the original Xbox game (a disc image, either a full dump or an xiso, or the extracted
disc with its `default.xbe`) and it gives you a zip to extract to the root of the SD card. Everything runs in your
browser: the game files never leave your computer.

It is the [SSX3NX installer](https://github.com/sBananz/SSX3NX-installer) for this game. That is adapted from
[defjam-sw-installer](https://github.com/R-drg/defjam-sw-installer) by R-drg, which comes from
[the-simpsons-game-nx-installer](https://github.com/R-drg/the-simpsons-game-nx-installer) and
[nfsmw-nx-installer](https://github.com/StevensND/nfsmw-nx-installer) by StevensND. It uses the same three steps, the
same disc image reader and zip writer, and the same way of streaming a package of several GB to disk. It sits beside the
Windows-only NFLS2NX Builder (`NFLS2NX Builder.bat`), which builds the program from source.

## What it does

1. Finds `default.xbe` (in the disc image, or in the chosen folder, even one level down) and identifies it by its
   SHA-256 in `release/manifest.json`. NFLS2NX is compiled from one exact executable, the PAL (European) release:

   | | |
   |---|---|
   | SHA-256 | `cfebd8a82f7e9269c638b7ca0b96fd390a17235a1338a0a68b9c12e885ee1786` |
   | SHA-1 | `2a80d187bb13299cb90035a51d4874e07fc5b6e3` (the one the Windows builder checks) |
   | Size | 2,981,888 bytes |
   | Title ID | `45410057` |

   Any other executable is refused. The page can tell another release of NFL Street 2 (same title ID in the
   executable's certificate) apart from a different game.
2. Downloads `NFLS2NX.nro` and checks its SHA-256.
3. Writes the zip, everything under `switch/nfls2nx/`:

   | File | |
   |---|---|
   | `NFLS2NX.nro` | the program |
   | `NFL Street 2 env.txt` | settings (first install only) |
   | `README.txt`, `LICENSES.txt` | instructions, and the licences of the software in the NRO |
   | `game/` | the disc's files: `default.xbe` and `DATA/`, without `$SystemUpdate`, `TDATA` or `UDATA` (first install only) |

   The update package holds only the program, `README.txt` and `LICENSES.txt`, and needs only `default.xbe`. The
   player's settings and the `Partition*.img` saves are never in a package. The game creates those images (about 5.2 GB)
   on its first start.
4. Streams the zip to disk through the service worker, so it never has to fit in memory.

The page and the downloaded program are cached by the service worker. After the first visit, the page also works
without a connection.

## Layout

| Path | Contents |
|---|---|
| `index.html`, `app.js` | The page and its interface (texts in `lib/i18n.js`, English) |
| `worker.js` | Builds the package off the main thread |
| `sw.js` | Offline cache and the download stream |
| `lib/` | Disc image reader (XDVDFS: xiso and full dumps), identification and packaging, zip writer (ZIP64) |
| `release/` | The list of builds, the settings file, the README and the licences that go into the zip |
| `test/` | A Node script that runs the same code as the page on a synthetic game |

## Deployment

The NRO is not stored here. It is the `NFLS2NX.nro` asset of a release of
[sBananz/nflstreet2](https://github.com/sBananz/nflstreet2/releases). The workflow in `.github/workflows/deploy.yml`
tests the package code, downloads the NRO from the latest release, checks its SHA-256 against `release/manifest.json`,
and publishes the page on GitHub Pages. It runs on every push to `main`. Pages is set to deploy from GitHub Actions
(Settings > Pages > Source).

To publish a new build:

1. In nflstreet2, build `NFLS2NX.nro` from the commit being released and attach it to a GitHub release.
   Pre-releases are ignored.
2. Nothing else is needed. nflstreet2's `notify-installer.yml` sends a `repository_dispatch` here (type
   `nfls2nx-release`, payload `{ "tag", "nro_sha256" }`). This repository's deployment then downloads that release's
   `NFLS2NX.nro` and checks that its SHA-256 matches both GitHub's record of the asset and the payload. It commits the
   hash and version to `release/manifest.json` and publishes. The deployment refuses an NRO whose hash doesn't match.
3. If they changed, copy `switch/NFL Street 2 env.txt` from nflstreet2 to `release/`. `release/README.txt` and
   `release/LICENSES.txt` are this repository's versions of the package's README and licences; edit them here.

Without the dispatch, use Actions > Deploy to GitHub Pages > Run workflow, give the tag and tick *Take this release
into the manifest*. Or edit `nro_sha256` and `version` in `release/manifest.json` by hand and push.

## Testing locally

```sh
node test/package_node.mjs [path/to/default.xbe]
cp /path/to/NFLS2NX.nro release/
python3 serve.py           # http://127.0.0.1:8194/
```

With a path to your own `default.xbe`, the test also checks that the manifest knows it.

## Licence

GPL-3.0 (`LICENSE`), as the installers it comes from. Third-party parts are listed in [NOTICES.md](NOTICES.md).

<sub>*NFL Street 2* © 2004 Electronic Arts Inc., developed by EA Tiburon. NFL team names and logos are trademarks
of the NFL and its teams. This is an unofficial fan project, not affiliated with or endorsed by Electronic
Arts, EA Tiburon, the NFL, Microsoft or Nintendo.</sub>
