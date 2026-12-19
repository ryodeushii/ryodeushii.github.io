---

title: Z790 AORUS profile reader
tagline: A read-only terminal viewer that decodes Gigabyte Z790 AORUS MASTER X BIOS profile files.
repo: ryodeushii/z790-aorus-master-x-profile-reader
published: false
figure: hex
stack: [TypeScript, Ink]
order: 4
---

Gigabyte BIOS profiles are binary files. This tool decodes the CPU and memory sections of a saved profile, including calibrated F12 memory rail voltages, and shows them in the terminal.

## Features

- Mouse-driven section panes in the terminal.
- Search across decoded fields.
- Lossless exports of the decoded profile.
- Read-only: it never writes a profile.
