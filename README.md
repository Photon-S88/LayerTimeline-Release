# Layer Timeline for Cinema 4D

[Help (English)](https://photon-s88.github.io/LayerTimeline-Release/) · [日本語ヘルプ](https://photon-s88.github.io/LayerTimeline-Release/ja/)

[![Layer Timeline for Cinema 4D, the trailer](docs/media/trailer.jpg)](https://photon-s88.github.io/LayerTimeline-Release/film.html)

[▶ Watch the trailer (34 s, silent)](https://photon-s88.github.io/LayerTimeline-Release/film.html) · [Help](https://photon-s88.github.io/LayerTimeline-Release/) · [Download latest release](https://github.com/Photon-S88/LayerTimeline-Release/releases/latest)

You know After Effects. You open Cinema 4D, and seeing when objects appear, staggering keyframes, or cutting between cameras means bouncing across multiple managers.

**Layer Timeline** brings an After Effects–style layer timeline directly into Cinema 4D 2027. Trim visibility spans, reveal only keyed parameters with `U` / `UU`, shape F-Curves with live Handle Influence %, stagger timing with Cadence, auto-switch cameras from layer spans, and sync motion to WAV/MP3 beats inside one dockable panel. Both **English** and **Japanese** UI are built into a single plugin.

[Download it](https://github.com/Photon-S88/LayerTimeline-Release/releases/latest) · [What is new](https://photon-s88.github.io/LayerTimeline-Release/reference.html#changelog)

---

## Who it is for

Motion graphics designers using Cinema 4D who want After Effects–style layer bars, fast `U` / `UU` keyframe editing, beat-synced audio, and visual camera cuts without locking scenes into proprietary data.

---

## Install

Requirements: **Windows** and **Cinema 4D 2027**. WAV audio works out of the box; MP3 files require `ffmpeg` on your PATH.

1. Download **`LayerTimeline-PhotonS-2027-01-Standard.zip`** from [Releases](https://github.com/Photon-S88/LayerTimeline-Release/releases/latest) and extract it.
2. In Cinema 4D, open **Edit → Preferences → Open Preferences Folder...**, then close Cinema 4D.
3. Move any older `LayerTimeline` folder out of `plugins`, then place the extracted `LayerTimeline` folder inside `plugins`.
4. Restart Cinema 4D, press `Shift + C`, and run **Layer Timeline**.

UI language defaults to **Auto** (matches your Cinema 4D language) and can be switched live anytime under **Preferences (Gear) → General → Language** (`Auto` / `English` / `日本語`).

### Demo scene (optional)

Download **`LayerTimeline-Demo-Scene.zip`** from [Releases](https://github.com/Photon-S88/LayerTimeline-Release/releases/latest) (`LayerTimeline_Demo_RS.c4d` + `demo_beat_120bpm.wav`) to try layer spans, nested Tag/Material/Field tracks, Camera Stage cuts, audio BPM sync, and Cadence right away in Cinema 4D 2027 (Redshift).

### Optional signature verification (PowerShell)

Download the matching `.sig` file and `Verify.ps1` into the same folder as the ZIP and run:

```powershell
.\Verify.ps1 .\LayerTimeline-PhotonS-2027-01-Standard.zip
```

---

## What you get

- **Layers and IN/OUT spans:** Automatic Mode mirrors the Object Manager hierarchy; User Mode lets you build a custom layer list in any order. Drag bar ends or press `Alt + [` / `Alt + ]` to trim visibility, drag bar centers to move spans with all keys, or lock IN/OUT editing globally.
- **Keyframes and F-Curve:** Press `U` (selected) or `UU` (all layers) to reveal only keyed tracks without unwanted select-all. Toggle the F-Curve editor with `Alt + Click` on any layer (in **Split view** or full-height **Replace timeline** mode), see live AE-style `Out / In XX%` handle influence, align linear-to-curve transitions with `Prev` / `Next`, zero handles by right-click, and set Work Areas with `B` / `N`.
- **Auto-nested tracks:** Keyed Tags (`T`), Materials (`M`, including Redshift nodes), Shaders (`S`), and Field Layers (`F`) appear automatically beneath their parent object. Unkeyed items add zero rows. Collapsed layers show read-only summary key diamonds.
- **Cadence (12 timing modes):** Stagger, Chain, Offset, Align Start/End, Distribute, Reverse Order, Time Reverse, Time Stretch, Random, Shuffle, and Reroll across layers or selected keys, with an interactive live preview canvas and customizable toolbar.
- **Camera Stage:** Automatically switches cameras from camera layer spans and stacking order (AE top-most wins), holds the previous camera across gaps, displays all cuts on a bottom Camera Cuts strip, and safely detects conflicts with manual Stage Objects.
- **Audio, BPM and beat snap:** Dedicated WAV/MP3 waveform lane with live volume scaling, automatic BPM detection, Beat 1 alignment, metronome click, Audio Scrub toggle, and beat and marker snapping.
- **Search, C4D Layers and Two-Way Takes:** Compact `Ctrl + F` search and type filters (Hide Nulls, Cameras, Lights, Keyed only) in a flat list, vertical drag-paint C4D Layer colors, multi-window sync, and two-way User Mode Take controls (`+ Take`, `User → Take`, `Take → User` with single-step Undo).
- **Customization:** Configure themes, Standard or Compact row height and F-Curve icons, toolbar icon visibility and order, optional external easing plugin shortcut (such as Motion Manager), and built-in GitHub Releases update checking.

---

## What Layer Timeline writes to Cinema 4D

Layer Timeline is designed to stay non-destructive. Scenes saved with Layer Timeline open and render normally even on machines or render farms without the plugin installed:

- Layer IN/OUT spans are stored as standard Editor and Render Visibility keyframes.
- Camera Stage manages one standard Cinema 4D Stage Object.
- Audio and Metronome use standard `CTsound` tracks compatible with Render Settings **Include Sound**.
- Layer colors and Takes sync directly with Cinema 4D's native Layer and Take systems.

---

## Updates and feedback

- Check for new releases inside Cinema 4D via **Preferences (Gear) → Update → Check for Updates**.
- If you encounter a bug, please open an issue with your Cinema 4D version and any error output from **Extensions → Console**.

---

## Credits and notice

Created by **Photon-S / Koji Iida** (Motion Graphics Designer).

- X (Twitter): https://x.com/Photon_S8
- Portfolio: https://fastdest.myportfolio.com/

Redistribution, re-uploading, or unauthorized modification of the compiled plugin package is prohibited. Always keep backups of important project files. Cinema 4D is a trademark of Maxon Computer GmbH.

© 2027 Photon-S. All Rights Reserved.
