---
title: Z790 AORUS profile reader
tagline: I decode the binary BIOS profiles of my Z790 AORUS MASTER X, using field definitions I extracted from the board's firmware image.
repo: ryodeushii/z790-aorus-master-x-profile-reader
figure: hex
screenshots:
  - src: ../../assets/projects/z790-aorus-profile-reader/reader.webp
    alt: Terminal viewer comparing two synthetic F12 profiles, showing CPU power limits and voltage offsets.
    caption: Comparing two synthetic F12 profiles in the terminal
stack: [TypeScript, Ink]
order: 4
---

I tune memory and CPU voltages on this board and keep the results as BIOS profiles, but a saved profile is an opaque binary file. I wanted to read my own tuning back outside the BIOS, which meant working out what each byte means.

## Where the field map comes from

The BIOS setup screens are defined by forms inside the firmware image. I extracted the numeric and option fields from the F12 setup module, with their offsets in the profile file, and generated a schema from them. Fields whose help text was missing from the index, such as the memory multiplier and internal VCCSA, I mapped by hand.

## Being honest about the numbers

- Memory rail voltages are decoded with their calibration.
- The voltage–frequency curve view uses published i9-14900K factory points (from SkatterBencher) as reference anchors; the profile itself doesn't contain them.
- One conversion, 1 mV per code with raw 302 as zero, is my working interpretation, and the viewer says so.

The viewer is read-only. I can search decoded fields, compare two profiles and export the original bytes alongside the settings.
