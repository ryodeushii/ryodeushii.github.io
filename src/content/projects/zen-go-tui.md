---

title: zen-go-tui
tagline: A terminal UI for the Antelope Zen Go Synergy Core audio interface, built on a reverse-engineered HID protocol.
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

Antelope ships no Linux control software for the Zen Go. This TUI talks to the interface directly; every command comes from USB HID captures, documented in the repository's protocol reference.

## Controls

- **Outputs:** monitor, HP1 and HP2 volume, mute and dim.
- **Mixer:** 16-channel stereo mixer on two surfaces with level, mute, pan, link and source per strip.
- **Preamp:** A1/A2 gain, mic/line/Hi-Z input mode, phantom power and phase invert.
- **Meters:** per-strip and input peak meters on a shared scale.
- **Profiles:** save and load device state as TOML.
- **Raw view:** live HID packet inspection with diff highlighting.
