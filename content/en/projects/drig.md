---
title: "DRIG"
translationKey: "drig"
weight: 1
tagline: "DRIG: an open-source reimplementation of Race Driver: GRID (2008) for modern systems"
description: "DRIG is an open-source reimplementation of Race Driver: GRID (2008) in Rust with the Bevy engine."
tech: ["Rust", "Bevy", "GPL-3.0-or-later"]
repo: "https://github.com/PipeKnight/drig-race-driver"
site: "https://pipeknight.github.io/drig-race-driver/"
---

{{< figure src="https://github.com/user-attachments/assets/f46aebc0-85d4-422a-9b75-f2b3b9c99744" alt="DRIG running a race" caption="Screenshot of DRIG. It shows content from Race Driver: GRID (2008), which belongs to its rights holders and is not covered by this site's licence." loading="lazy" >}}

## What it is

DRIG is a reimplementation of Codemasters' Race Driver: GRID (2008) in Rust with the [Bevy](https://bevyengine.org/) engine. The goal is a faithful recreation: the same handling, AI, damage, events and menus as the original game, on a modern, open codebase.

The repository contains no game assets. DRIG reads tracks, cars, textures, sounds and game data from your own installed copy of GRID, the same way OpenMW uses Morrowind's data files.

The original program is studied with Ghidra and other reverse-engineering tools, and its behaviour is written again in Rust and checked against the original. The port does not reuse original code or bundle original data.

## Status

Early and experimental, but you can already race. Working today:

- driving physics, tyres, suspension, gearbox and driver aids, ported from the original code;
- circuit races, Time Trial, Drift, Touge, Demolition Derby, the Le Mans 24 Hours and the championship series, chosen from the original Race Day menu;
- AI opponents on the original racing lines;
- body, collision, mechanical and handling damage, including wheel detachment;
- career (GRID World), replays and Flashback;
- keyboard, gamepad and steering wheel.

Expect crashes, missing features and visual differences from the original. The [README](https://github.com/PipeKnight/drig-race-driver#status) has the full list and links to the roadmap.

## Platforms

<dl class="facts">
  <dt>Windows</dt><dd>Windows 10 or 11, a single program file</dd>
  <dt>Linux</dt><dd>x86_64, glibc 2.35 or newer, Vulkan; AppImage or tar.gz. So far tested only in WSLg</dd>
  <dt>macOS</dt><dd>Apple Silicon</dd>
  <dt>Android</dt><dd>experimental, arm64, Android 12 or newer</dd>
</dl>

## Download

Builds for each system are on the [releases page](https://github.com/PipeKnight/drig-race-driver/releases). Start with the [latest release](https://github.com/PipeKnight/drig-race-driver/releases/latest); its notes list what was tested on each system.

## You need your own copy of the game

No game data is included. To play, you need a legally purchased copy of Race Driver: GRID (2008) for PC, for example from Steam. DRIG finds a Steam installation by itself.

DRIG is an independent project. It is not affiliated with, endorsed by or connected to Codemasters or Electronic Arts. "Race Driver: GRID" and related names are trademarks of their respective owners. DRIG is distributed under the GNU General Public License, version 3 or later.
