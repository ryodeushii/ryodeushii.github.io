---
title: RoR2 Unlocker
tagline: A Risk of Rain 2 save editor that changes only the fields it means to, built on one Rust engine with desktop and browser editions.
repo: ryodeushii/ror2-unlocker
demo: https://ryodeushii.github.io/ror2-unlocker/
figure: flags
screenshots:
  - src: ../../assets/projects/ror2-unlocker/editor.webp
    alt: Browser editor previewing Acrid and Loader unlocks and a lunar coin change from 7 to 250.
    caption: Previewing changes to a synthetic profile before downloading a backup
stack: [Rust, Tauri, WebAssembly]
order: 5
---

Parsing a save and writing it back out from scratch loses comments, unknown fields and formatting. I wanted an editor that treats a save file as something you shouldn't damage, so this one edits the file in place.

## Edits that touch only what they should

The engine changes four places in the profile XML: achievements, discovered pickups, coins and unlock records. Every other byte stays as it was, including line endings, comments and identifiers the catalog doesn't recognize. It rejects anything ambiguous: external entities, unknown IDs, duplicated fields, files over 32 MiB.

- **Desktop (Tauri):** each save writes an exact backup next to the profile, checks that the file hasn't changed since it was opened, and replaces it atomically. A save with no changes writes nothing.
- **Browser (WebAssembly):** the same Rust engine runs in the page. The file stays in memory and nothing is uploaded; you download an exact-byte backup alongside the edited file.

The catalog is a versioned snapshot of 699 unlocks from the installed game build, through the Hallowed Concepts expansion. Each unlock is linked to the achievements and rewards it depends on, so granting one doesn't leave the profile inconsistent.
