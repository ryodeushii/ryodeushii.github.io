---
title: zen-go-tui
tagline: I captured the USB traffic of an Antelope Zen Go, documented its HID protocol, and built a terminal mixer so I can run the interface from Linux.
repo: ryodeushii/zen-go-tui
figure: meters
screenshots:
  - src: ../../assets/projects/zen-go-tui/mixer-strips-9-16.png
    alt: Terminal mixer view of the Zen Go showing preamp gain, mixer strips 9 to 16 with pan and level meters, and the three outputs.
    caption: Mixer — strips 9–16 on the second surface
  - src: ../../assets/projects/zen-go-tui/routing.png
    alt: Routing popup over the mixer, pairing USB record channels with mixer strip sources.
    caption: Routing — USB record pairs mirror strip sources
  - src: ../../assets/projects/zen-go-tui/preamp-source-type.png
    alt: Preamp mode picker listing Mic, Line and Hi-Z over the mixer view.
    caption: Preamp — mic, line or Hi-Z input mode
  - src: ../../assets/projects/zen-go-tui/profiles.png
    alt: Profiles popup with one saved profile and load, save, rename and delete actions.
    caption: Profiles — device state saved as TOML
  - src: ../../assets/projects/zen-go-tui/options.png
    alt: Options popup with refresh rate, peak hold and auto-save settings.
    caption: Options — refresh rate, peak hold, auto-save
stack: [Rust, ratatui, HID]
order: 3
---

The Zen Go's mixer, preamps and routing are set from Antelope's control panel, which doesn't run on my Linux desktop. So I recorded what the panel sends over USB, one control at a time, and wrote the protocol down.

## How I mapped it

I captured traffic while changing one setting at a time: each mix bus, the headphone and monitor outputs, preamp clipping, a baseline with every channel muted. Comparing each capture with the baseline showed which bytes a control changes. The results are in the repository as a protocol reference covering the mixer, the preamps and effect controls, separate from the UI code. The app's Raw view does the same comparison live: it highlights every byte that differs from a captured baseline, so I can check new controls against the real device.

## What it controls

- **Outputs:** monitor, HP1 and HP2 volume, mute and dim.
- **Mixer:** 16 stereo strips on two surfaces with level, mute, pan, link and source.
- **Preamps:** A1/A2 gain, mic/line/Hi-Z, phantom power and phase invert.
- **Meters:** strip and input peaks on one scale.
- **Profiles:** device state saved as TOML.

A mock mode runs the UI without the hardware, and a udev rule ships for permissions. I'm now capturing traffic from a larger Antelope interface to see how much of the protocol carries over.
