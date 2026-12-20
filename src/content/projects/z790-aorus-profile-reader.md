---
title: Z790 AORUS profile reader
tagline: A terminal viewer for the binary BIOS profiles of my Z790 AORUS MASTER X, built on field definitions I extracted from the motherboard's firmware image.
repo: ryodeushii/z790-aorus-master-x-profile-reader
figure: hex
screenshots:
  - src: ../../assets/projects/z790-aorus-profile-reader/reader.webp
    alt: Terminal viewer comparing two synthetic F12 profiles, showing CPU power limits and voltage offsets.
    caption: Comparing two synthetic F12 profiles in the terminal
stack: [TypeScript, Ink]
order: 4
---

I tune memory and CPU voltages on this motherboard and save the settings as BIOS profiles, but each saved profile is an opaque binary file. I wanted to inspect those settings without entering the BIOS, so I had to work out how they were encoded.

## Where the field map comes from

The BIOS setup screens are defined by forms inside the firmware image. I extracted the numeric fields, option fields and their profile offsets from the F12 setup module, then generated a schema from them. I manually mapped fields whose help text was missing from the index, including the memory multiplier and internal VCCSA.

## Being honest about the numbers

- The decoder applies each memory rail's calibration to its voltage.
- The voltage–frequency curve view uses factory points for the Core i9-14900K, published by SkatterBencher, as a reference; the profile itself doesn't contain them.
- One conversion remains provisional: I read a raw value of 302 as zero, with each step worth 1 mV. The viewer marks it as an assumption.

The viewer is read-only. I can search decoded fields, compare two profiles and export the original bytes alongside the settings.
