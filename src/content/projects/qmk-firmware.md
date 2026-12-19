---

title: NuPhy custom firmware
tagline: QMK firmware for NuPhy Gem80, Halo75 V2, Halo96 V2 and Air75 V2, with fixes and features the stock firmware lacks.
repo: ryodeushii/qmk-firmware
branch: nuphy-keyboards
figure: keymap
stack: [C, QMK, VIA]
order: 1
---

A QMK fork that replaces NuPhy's stock firmware on four boards. It started with the Gem80 and grew as owners of the other boards asked for the same fixes.

## What it changes

- **Wireless that behaves.** RF and Bluetooth work correctly where the official firmware did not, and the board wakes from deep sleep in wireless mode without a cable.
- **SOCD for W/S and A/D.** Toggle it from the function row; WASD gets its own highlight in VIA when it is on.
- **Numeric battery indicator.** The F-row and number row show the exact charge percentage.
- **Faster matrix scanning** through a custom matrix implementation.
- **A full Air75 V2 firmware**, written from scratch for this fork.
- **VIA configuration** for indicators, sleep behaviour and battery display.

Every release is checked against the official firmware with latency tests, and the results are published with the release notes.
