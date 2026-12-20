---
title: RoR2 Unlocker
tagline: A Risk of Rain 2 save editor that leaves every byte outside the edited fields untouched. The desktop and browser editions share one Rust engine.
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

Parsing a save and rewriting it from scratch can discard comments, unknown fields and formatting. I wanted to change individual values without rewriting the rest of the file, so this editor patches only the relevant XML fields.

## Edits that touch only what they should

The engine edits four parts of the profile XML: achievements, discovered pickups, coins and unlock records. Every other byte stays as it was, including line endings, comments and identifiers the catalog doesn't recognize. It refuses to edit ambiguous or unsafe input: external entities, duplicated fields, selections with unknown IDs and files over 32 MiB.

- **Desktop (Tauri):** before saving, the app writes a byte-for-byte backup next to the profile and checks that the file hasn't changed since it was opened, then replaces it atomically. If nothing has changed, it leaves the file untouched.
- **Browser (WebAssembly):** the same Rust engine runs locally in your browser. The file stays in memory and nothing is uploaded; you download a byte-for-byte backup alongside the edited file.

The versioned catalog lists 699 unlocks extracted from the game, up to the Hallowed Concepts expansion. It tracks which achievements and rewards each unlock depends on, so the editor keeps the profile consistent when it grants one.
