NFL Street 2 for Nintendo Switch (NFLS2NX) 0.9.1
================================================

A native Switch port of NFL Street 2 (PAL Xbox version), built from a
static recompilation of the game. It runs as homebrew (.nro): widescreen,
Switch controls and button prompts.

This package does NOT contain the game's data. You need your own copy
of the PAL (European) Xbox disc.


WHAT YOU NEED
-------------
- A Switch running custom firmware (Atmosphere) with the Homebrew Menu.
- Your own dump of the PAL Xbox NFL Street 2 disc: default.xbe and the
  DATA folder next to it.
- About 7 GB free on the SD card: ~1.7 GB for the game files, plus ~5.2 GB
  of emulated Xbox hard disk that the game creates the first time it starts.


INSTALLING
----------
1. Copy the "nfls2nx" folder to sdmc:/switch/ on your SD card.
   You should end up with:

     sdmc:/switch/nfls2nx/NFLS2NX.nro
     sdmc:/switch/nfls2nx/NFLS2NX.sym
     sdmc:/switch/nfls2nx/NFL Street 2 env.txt
     sdmc:/switch/nfls2nx/README.txt

2. Copy your disc dump into a "game" folder next to it:

     sdmc:/switch/nfls2nx/game/default.xbe
     sdmc:/switch/nfls2nx/game/DATA/...

3. Start the Homebrew Menu by opening a game while holding R
   (title override). Don't use the Album: homebrew started from there
   doesn't get enough memory to run the game.

4. Pick NFL Street 2 (NFLS2NX). The first start takes a few minutes
   longer while the emulated hard disk (Partition0-5.img) is created.


CONTROLS
--------
In a match the face buttons work by position, like the Xbox pad (Switch B
is where the Xbox A was, and so on). The on-screen prompts show the Switch
button to press.

Menus: A confirm, B back, and the prompts show the right buttons.
+ pauses. Rumble works on every connected controller (strength:
NFLS2NX_RUMBLE). Every control setting is in "NFL Street 2 env.txt".

There is no Xbox Live.


SAVES
-----
Your saves are in sdmc:/switch/nfls2nx/game/UDATA/45410057/. Don't delete
that folder, or the Partition*.img files. To update, replace only
NFLS2NX.nro (and NFLS2NX.sym).


KNOWN ISSUES
------------
- The busiest moments of a play run at around 38-45 frames a second
  instead of 50.


WHAT'S NEW IN 0.9.1
-------------------
- Music and crowd ambience no longer stop for good partway through.
- Rumble works on every connected controller (it mostly didn't before).


IF SOMETHING GOES WRONG
-----------------------
Set RECOMP_LOG_LEVEL=info in "NFL Street 2 env.txt", make it happen again,
and open an issue at https://github.com/sBananz/nflstreet2/issues with
NFLS2NX.log (and crash_report.log if there is one).

The build contains code translated from your copy of the game: keep it to
yourself.

Unofficial fan project, not affiliated with EA, the NFL, Microsoft or
Nintendo. GPL-3.0-only.
