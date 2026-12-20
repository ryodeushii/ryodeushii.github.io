---
title: Holdoff
tagline: A browser-based oscilloscope workstation for the Hantek 6204BD. I built it after recovering my scope from a corrupted boot header, and I verify its measurements on the bench.
repo: ryodeushii/holdoff
demo: https://ryodeushii.github.io/holdoff/
figure: scope
screenshots:
  - src: ../../assets/projects/holdoff/measure.webp
    alt: Holdoff measuring a recorded 1 kHz compensation signal on channel 4, with the measurements panel listing period, duty cycle, jitter and overshoot.
    caption: Measure — a 1 kHz compensation signal recorded from a 6204BD
  - src: ../../assets/projects/holdoff/bench.webp
    alt: Bench view with two inputs and the readings panel.
    caption: Bench — two inputs with live readings
  - src: ../../assets/projects/holdoff/fft.webp
    alt: FFT of a 1 kHz sine wave with measurement results.
    caption: Analyze — FFT of a 1 kHz sine wave
  - src: ../../assets/projects/holdoff/spi.webp
    alt: SPI decoder beside three logic traces.
    caption: Decode — SPI decoder beside three logic traces
stack: [TypeScript, Rust, WebUSB]
order: 2
---

My 6204BD no longer appeared as an oscilloscope over USB. Instead, it enumerated as a bare Cypress FX2 chip: the first byte of its boot EEPROM no longer held the signature the chip's boot ROM expects. Holdoff grew out of my attempt to understand what happened and get the scope running again without the vendor's software.

## Recovering the scope

I dumped the 8 KB EEPROM twice and reconstructed the firmware's RAM image from its records. Booting that image from RAM made the device identify itself as an oscilloscope again. In the recovered firmware, the handler for a driver-version request writes fixed bytes to whatever address the caller passes. A driver for the 6022 family uses the same request for a different purpose, which matches the damage I found. That's the most likely explanation, but I can't prove it: I have no trace showing which driver sent the request.

The Rust `eeprom` tool restores the four header bytes, writing the critical byte last, and verifies the whole image twice. After a power cycle, the scope enumerated correctly and captured signals without a firmware upload. The tool refuses to write without an explicit chip confirmation and the SHA-256 hash of the backup, and it never writes replacement firmware.

## Measurements I can defend

Holdoff marks voltage readings as estimates until the channel and range have been calibrated, and it shows which checks are still pending. So far, I've:

- reproduced the Windows driver's voltage scaling for each range;
- separated probe zero adjustment from the scope's internal self-calibration;
- measured drift on each channel after cold starts and reconnects;
- saved zero corrections to the scope in two rounds, each after a backup and a typed confirmation: 11 groups of settings first, then 4 more, covering 57 settings in total. Across those settings, the mean zero error was 0.237 raw ADC codes shortly after a restart and 0.100 once the scope had warmed up.

The hosted app leaves out calibration writes because I haven't yet tested restoring a backup on real hardware.

## What it does

- **Capture** on up to four inputs with edge, pulse and video triggers, at up to 1 GS/s on one channel (500 MS/s on two, 250 MS/s on three or four).
- **Decode** UART, SPI, I²C and Classical CAN, with two decoders on one timeline.
- **Analyze** signals with FFTs, waterfall plots, noise density, XY plots and math channels.
- **Test** signals against pass/fail masks, compute gated statistics and compare captures against saved references.
- **SwitchLab** replays recorded switch bounce through debounce algorithms. I use it to tune debounce for the NuPhy firmware.

It runs entirely in the browser, can be installed for offline use and keeps samples on your machine. Built-in examples work without a scope.
