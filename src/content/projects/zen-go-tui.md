---

title: zen-go-tui
tagline: A terminal UI for the Antelope Zen Go Synergy Core audio interface, built on a reverse-engineered HID protocol.
repo: ryodeushii/zen-go-tui
figure: meters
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
