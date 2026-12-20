/**
 * Procedural pixel glyph for a post: a 7×7 grid mirrored left to right, seeded by the post id.
 * The same id always gives the same glyph, so the list row, the post header and the social
 * card all show one mark. Pure data: callers draw it (inline SVG on pages, the OG endpoint).
 */

export const GLYPH_SIZE = 7;

/** 1 = accent, 2 = dimmed accent, 3 = warm neutral. 0 cells stay empty. */
export type Tone = 0 | 1 | 2 | 3;

export interface Glyph {
	/** 32-bit seed from the id, shown as a hex label. */
	seed: number;
	/** SVG path data per tone (index 0 = tone 1), in grid units (one cell = 1×1). */
	paths: [string, string, string];
}

/** FNV-1a: small, stable across runtimes, good enough spread for short slugs. */
function hash(s: string) {
	let h = 0x811c9dc5;
	for (let i = 0; i < s.length; i++) {
		h ^= s.charCodeAt(i);
		h = Math.imul(h, 0x01000193);
	}
	return h >>> 0;
}

/** mulberry32: deterministic stream of floats in [0, 1) from a 32-bit seed. */
function rng(seed: number) {
	let a = seed;
	return () => {
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

const HALF = Math.ceil(GLYPH_SIZE / 2);
/** A glyph reads as a mark only between these fill counts (of 49 cells). */
const MIN_FILLED = 16;
const MAX_FILLED = 30;

function cells(next: () => number): Tone[] {
	const grid: Tone[] = new Array(GLYPH_SIZE * GLYPH_SIZE).fill(0);
	for (let y = 0; y < GLYPH_SIZE; y++) {
		for (let x = 0; x < HALF; x++) {
			if (next() >= 0.52) continue;
			const r = next();
			const tone: Tone = r < 0.46 ? 1 : r < 0.8 ? 2 : 3;
			grid[y * GLYPH_SIZE + x] = tone;
			grid[y * GLYPH_SIZE + (GLYPH_SIZE - 1 - x)] = tone;
		}
	}
	return grid;
}

export function glyph(id: string): Glyph {
	const seed = hash(id);
	const next = rng(seed);
	let grid = cells(next);
	// Redraw from the same stream until the density reads as a mark: still deterministic per id.
	for (let i = 0; i < 16; i++) {
		const filled = grid.filter(Boolean).length;
		if (filled >= MIN_FILLED && filled <= MAX_FILLED) break;
		grid = cells(next);
	}
	const paths: [string, string, string] = ["", "", ""];
	grid.forEach((tone, i) => {
		if (tone)
			paths[tone - 1] +=
				`M${i % GLYPH_SIZE} ${Math.floor(i / GLYPH_SIZE)}h1v1h-1z`;
	});
	return { seed, paths };
}

/** "0x3A91F0C2": the seed as a label for the post header and the social card. */
export const seedLabel = (seed: number) =>
	`0x${seed.toString(16).toUpperCase().padStart(8, "0")}`;
