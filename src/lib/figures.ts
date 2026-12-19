import type { CollectionEntry } from "astro:content";

export type FigureKind = CollectionEntry<"projects">["data"]["figure"];

/** Text captions for the code-generated project figures; the canvases themselves are decorative. */
export const figureCaptions: Record<FigureKind, string> = {
	keymap: "generated · 75% layout from row unit widths; Fn keys illustrative",
	scope: "generated · sine + 10-harmonic square, DFT of CH2",
	meters: "generated · RMS / peak of synthetic signals, dBFS",
	hex: "synthetic bytes · not a real BIOS profile",
	flags: "generated · seeded flag field, one group selected",
};
