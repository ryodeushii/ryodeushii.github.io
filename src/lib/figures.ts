import type { CollectionEntry } from "astro:content";

export type FigureKind = CollectionEntry<"projects">["data"]["figure"];

/** Text captions for the code-generated project figures; the canvases themselves are decorative. */
export const figureCaptions: Record<FigureKind, string> = {
	keymap: "generated · 75% keyboard layout · Fn keys for illustration",
	scope: "generated · sine and 10-harmonic square waves · DFT of CH2",
	meters: "generated · RMS and peak levels of synthetic signals in dBFS",
	hex: "synthetic data · not a real BIOS profile",
	flags: "generated · unlock flags, one group selected",
};
