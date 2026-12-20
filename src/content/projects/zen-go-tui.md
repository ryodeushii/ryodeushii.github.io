---
title: zen-go-tui
tagline: I captured USB traffic from an Antelope Zen Go, documented its HID protocol and built a terminal mixer to control the interface on Linux.
repo: ryodeushii/zen-go-tui
figure: meters
screenshots:
  - src: ../../assets/projects/zen-go-tui/mixer-strips-9-16.png
    alt: Zen Go terminal mixer showing preamp gain, channel strips 9–16 with pan controls and level meters, and the three outputs.
    caption: Mixer — strips 9–16 on the second surface
  - src: ../../assets/projects/zen-go-tui/routing.png
    alt: Routing popup over the mixer, mapping USB recording channels to mixer strip sources.
    caption: Routing — USB recording pairs mapped to strip sources
  - src: ../../assets/projects/zen-go-tui/preamp-source-type.png
    alt: Preamp mode picker listing Mic, Line and Hi-Z over the mixer view.
    caption: Preamp — mic, line or Hi-Z input mode
  - src: ../../assets/projects/zen-go-tui/profiles.png
    alt: Profiles popup showing one saved profile and actions to load, save, rename or delete it.
    caption: Profiles — device settings saved in TOML files
  - src: ../../assets/projects/zen-go-tui/options.png
    alt: Options popup with refresh rate, peak hold and auto-save settings.
    caption: Options — refresh rate, peak hold, auto-save
stack: [Rust, ratatui, HID]
order: 3
---

Antelope's control panel configures the Zen Go's mixer, preamps and routing, but it doesn't run on my Linux desktop. So I recorded what the panel sends over USB, one control at a time, and reconstructed the protocol.

## How I mapped it

I started with a baseline capture in which every channel was muted. Then I changed one setting at a time, recording traffic for each mix bus, the headphone and monitor outputs, and the preamp clipping controls. Diffing those captures against the baseline showed which bytes a control modifies. The repository includes a standalone protocol reference covering the mixer, preamp and effects controls. The app's Raw view does the same comparison live: it highlights every byte that differs from a captured baseline, so I can check new controls against the real device.

## What it controls

- **Outputs:** volume, mute and dim for the monitor and both headphone outputs.
- **Mixer:** 16 stereo strips on two surfaces with level, mute, pan, channel linking and source selection.
- **Preamps:** gain, mic/line/Hi-Z input selection, phantom power and phase invert for A1 and A2.
- **Meters:** strip and input peaks on one scale.
- **Profiles:** device settings saved and restored as TOML files.

Mock mode runs the UI without the hardware, and the repository includes a udev rule for device access on Linux. I'm now capturing traffic from a larger Antelope interface to see how much of the protocol carries over.
