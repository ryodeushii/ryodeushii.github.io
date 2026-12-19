---

title: RoR2 Unlocker
tagline: A Risk of Rain 2 profile editor with a Rust engine, a Tauri desktop app and a WebAssembly browser edition.
repo: ryodeushii/ror2-unlocker
demo: https://ryodeushii.github.io/ror2-unlocker/
figure: flags
stack: [Rust, Tauri, WebAssembly]
order: 5
---

Both editions share one Rust engine for validation, unlock dependencies, preview and byte-preserving rendering. The catalog covers 699 choices through the Hallowed Concepts expansion: survivors, skills, achievements, skins, artifacts, items and equipment.

## Safety first

- Edits touch only achievements, discovered pickups, coins and unlock records. Every other byte of the XML stays unchanged.
- The desktop edition writes an exact-byte backup and replaces the profile atomically after checking its revision.
- The browser edition processes the file in memory through WebAssembly and uploads nothing.
