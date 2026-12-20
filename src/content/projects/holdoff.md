---
title: Holdoff
tagline: A browser workstation for the Hantek 6204BD. I built it after recovering my scope from a corrupted boot header, and I check its measurements on the bench.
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

My 6204BD didn't show up as a scope. It enumerated as a bare Cypress FX2 chip, because the first byte of its boot EEPROM had lost the signature the chip's boot ROM looks for. Holdoff grew out of the work to understand why and to get the scope running again, without vendor software.

## Recovering the scope

I dumped the 8 KB EEPROM twice and decoded its records into the firmware's RAM blocks. Booting that image from RAM brought the scope's identity back. In the recovered firmware, the handler for a driver-version request writes fixed bytes at whatever address the request gives it. A 6022-family driver sends that same request with a different meaning, which matches the damage I found. That cause is likely but not proven: nothing recorded who sent the request.

The Rust `eeprom` tool restores the four header bytes, writing the critical byte last, and verifies the whole image twice. After a power cycle the scope enumerated correctly and captured without any upload. The tool refuses to write without an explicit chip confirmation and the backup's SHA-256, and it never writes replacement firmware.

## Measurements I can defend

Holdoff labels voltages as estimates until they are calibrated, and it says which checks haven't been done yet. The calibration work so far:

- traced how the Windows driver scales voltages and matched it, range by range;
- separated probe zero from the scope's own self-calibration;
- measured cold-start and reconnect drift on each channel;
- saved 11 zero corrections to the scope after a backup and a typed confirmation. Mean zero error across the 33 corrected settings is 0.035 raw codes.

The hosted app leaves those calibration writes out, because I haven't yet tested restoring a backup on real hardware.

## What it does

- **Capture** on four inputs up to 1 GS/s with edge, pulse and video triggers.
- **Decode** UART, SPI, I²C and Classic CAN, with two decoders on one timeline.
- **Analyze** with FFT, waterfall, noise density, XY and math channels.
- **Test** with pass/fail masks, gated statistics and checks against recorded history.
- **SwitchLab** replays recorded switch bounce through debounce algorithms. I use it to tune debounce for the NuPhy firmware.

It runs entirely in the browser, installs for offline use, and keeps samples on your machine. Built-in examples work without a scope.
