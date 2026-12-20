---

title: Holdoff
tagline: An oscilloscope workstation for the Hantek 6204BD that runs in the browser over WebUSB.
repo: ryodeushii/holdoff
demo: https://ryodeushii.github.io/holdoff/
figure: scope
screenshots:
  - src: ../../assets/projects/holdoff/measure.webp
    alt: Holdoff measuring a recorded 1 kHz compensation signal on CH4, with the measurements panel listing period, duty, jitter and overshoot.
    caption: Measure — a 1 kHz compensation signal recorded from a 6204BD
  - src: ../../assets/projects/holdoff/bench.webp
    alt: Bench view with two inputs and the readings panel.
    caption: Bench — two inputs with live readings
  - src: ../../assets/projects/holdoff/fft.webp
    alt: FFT of a 1 kHz sine with measurements.
    caption: Analyze — FFT of a 1 kHz sine
  - src: ../../assets/projects/holdoff/spi.webp
    alt: SPI decoder beside three logic traces.
    caption: Decode — SPI beside three logic traces
stack: [TypeScript, Rust, WebUSB]
order: 2
---

Holdoff drives a Hantek 6204BD from Chromium with no vendor software, local daemon or server. Rust command-line tools handle USB discovery and EEPROM recovery. It is independent of Hantek and of the OpenHantek projects.

## What it does

- **Capture** on four inputs up to 1 GS/s with edge, pulse and video triggers.
- **Measure** with cursors, gated statistics, pass/fail masks and automated tests over history.
- **Decode** UART, SPI, I²C and Classic CAN, two decoders on one timeline.
- **Analyze** with FFT, waterfall, noise density, XY, math channels and power measurements.
- **Generate** arbitrary waveforms, bursts and stepped sine sweeps for gain and phase.
- **Record and replay** sessions with the original samples; export CSV, JSON, NumPy, SVG and PNG.

The app installs for offline use, and samples never leave the browser. Built-in examples let you try it without a scope.
