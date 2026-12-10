NFL Street 2 for Nintendo Switch (NFLS2NX) 0.9.0
================================================

A native Switch port of NFL Street 2 (PAL Xbox version), built from a
static recompilation of the game. It runs as homebrew (.nro): widescreen,
Switch controls and button prompts.

This package was made by the NFLS2NX web installer from your own copy
of the PAL Xbox disc. The files in game/ are that copy: they are yours
alone, so don't share this package.


WHAT YOU NEED
-------------
- A Switch running custom firmware (Atmosphere) with the Homebrew Menu.
- About 7 GB free on the SD card: ~1.8 GB for this package, plus ~5.2 GB
  of emulated Xbox hard disk that the game creates the first time it starts.


INSTALLING
----------
1. Extract the zip to the root of your SD card. You should end up with:

     sdmc:/switch/nfls2nx/NFLS2NX.nro
     sdmc:/switch/nfls2nx/NFL Street 2 env.txt
     sdmc:/switch/nfls2nx/README.txt
     sdmc:/switch/nfls2nx/LICENSES.txt
     sdmc:/switch/nfls2nx/game/default.xbe
     sdmc:/switch/nfls2nx/game/DATA/...

2. Start the Homebrew Menu by opening a game while holding R
   (title override). Don't use the Album: homebrew started from there
   doesn't get enough memory to run the game.

3. Pick NFL Street 2 (NFLS2NX). The first start takes a few minutes
   longer while the emulated hard disk (Partition0-5.img) is created.

To update to a new version, make the update package on the installer page
(it holds only NFLS2NX.nro, README.txt and LICENSES.txt) and extract it
the same way: your settings, game files and saves are left as they are.


CONTROLS
--------
In a match the face buttons work by position, like the Xbox pad (Switch B
is where the Xbox A was, and so on). The on-screen prompts show the Switch
button to press.

Menus: A confirm, B back, and the prompts show the right buttons.
+ pauses. Every control setting is in "NFL Street 2 env.txt".

There is no Xbox Live.


SAVES
-----
Your saves are in sdmc:/switch/nfls2nx/game/UDATA/45410057/. Don't delete
that folder, or the Partition*.img files.


KNOWN ISSUES
------------
- The busiest moments of a play run at around 38-45 frames a second
  instead of 50.
- Sometimes the music (and the crowd ambience in a match) doesn't start,
  or stops partway, and stays off until you restart the game.


IF SOMETHING GOES WRONG
-----------------------
Set RECOMP_LOG_LEVEL=info in "NFL Street 2 env.txt", make it happen again,
and open an issue at https://github.com/sBananz/nflstreet2/issues with
NFLS2NX.log (and crash_report.log if there is one).

Unofficial fan project, not affiliated with EA, the NFL, Microsoft or
Nintendo. GPL-3.0-only.
