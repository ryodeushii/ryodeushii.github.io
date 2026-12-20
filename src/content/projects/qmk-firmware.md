---
title: NuPhy custom firmware
tagline: I replaced NuPhy's stock firmware on four keyboards. On the Gem80, average key latency fell from 10.5 ms to about 1.5 ms, and wireless wake stopped dropping keystrokes.
repo: ryodeushii/qmk-firmware
branch: nuphy-keyboards
figure: keymap
stack: [C, QMK, ChibiOS, VIA]
order: 1
---

It started with my own Gem80: it double-typed and lagged, and its battery indicator always read full over Bluetooth. NuPhy publishes its QMK source, so I fixed the firmware myself. Other owners asked for the same fixes, and the fork now covers the Gem80, Halo75 V2, Halo96 V2 and Air75 V2.

## Latency: from 10.5 ms to 1.5 ms

The board was slow even when its debounce was set low. The cause was in the RTOS: on this ARM chip, ChibiOS rounds every `wait_us` up to at least 100 µs, so each sub-microsecond wait in the matrix scan cost 100 µs. I replaced it with a timer-backed wait and capped how many LEDs update in each pass.

I measure every release against the official firmware with an optocoupler rig on a Raspberry Pi. Over USB with the same debounce settings, the official 1.0.4 firmware averaged about **10.5 ms**, my previous release 7.6 ms, and release 1.1.1 **1.47–1.53 ms**.

## Debounce that doesn't double-type

The stock firmware worked around chatter with a stray delay. I removed it and moved to per-key eager debounce, adjustable at runtime. Then I implemented a truly asymmetric mode with separate press and release times; upstream QMK's "asymmetric" option uses one value for both. Later I measured the switches themselves with Holdoff: across 50 taps on one NuPhy Pink switch, the median press bounced for 210 µs and the worst for 1.47 ms.

## Wireless that wakes up

Many of the bugs were about sleep. In deep sleep the board stops its CPU and waits for a key row to wake it, so a key pressed in the instant before sleep would never wake it at all. The firmware now:

- checks the rows before entering sleep, and stays awake if a key is already down;
- queues the wake keystroke instead of dropping it;
- restores the LEDs only after the system clock is back at full speed;
- releases the RF wake pin from a timer instead of a blocking wait, measured from when the pin actually went high.

## One codebase for four boards

Each board started as its own copy of the vendor code, so every fix had to be made four times. I pulled the shared parts (power, wireless, lighting and the LED drivers) into a common core that all four boards build on, using the Gem80 as the reference. I also wrote the complete Air75 V2 firmware for this fork. Each release now builds 22 firmware files from one manifest, pinned to a specific upstream QMK version: VIA and plain builds, wired and three-mode.

When the community-written installation guide went offline, I rebuilt it from archived copies, so new owners still have a way to flash and recover their boards.
