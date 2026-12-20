import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import type { APIRoute, GetStaticPaths } from "astro";
import type { CollectionEntry } from "astro:content";
import { profile } from "../../data/cv";
import { getPosts } from "../../lib/blog";
import { formatDate } from "../../lib/format";
import { GLYPH_SIZE, glyph, seedLabel } from "../../lib/glyph";

/** 1200×630 social card per post: the post's glyph, its title and mono meta, drawn as SVG at build. */

export const getStaticPaths = (async () => {
	const posts = await getPosts();
	return posts.map((post) => ({ params: { id: post.id }, props: { post } }));
}) satisfies GetStaticPaths;

const require = createRequire(import.meta.url);
/** Fonts ride inside the file as data URIs: an SVG loaded as an image cannot fetch anything. */
const font = (file: string) =>
	readFileSync(require.resolve(file)).toString("base64");
const fonts = `@font-face{font-family:S;src:url(data:font/woff2;base64,${font("@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2")})}@font-face{font-family:M;src:url(data:font/woff2;base64,${font("@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2")})}`;

const esc = (s: string) =>
	s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** Greedy word wrap by character count; Newsreader at 64px fits about 34 characters in 1040px. */
function wrap(text: string, max: number, lines: number) {
	const out: string[] = [];
	let line = "";
	for (const word of text.split(/\s+/)) {
		const next = line ? `${line} ${word}` : word;
		if (next.length > max && line) {
			out.push(line);
			line = word;
		} else line = next;
	}
	out.push(line);
	if (out.length > lines) {
		out.length = lines;
		out[lines - 1] = `${out[lines - 1].replace(/\W*\s*\S*$/, "")}…`;
	}
	return out;
}

const W = 1200;
const H = 630;
const CELL = 22;
const TILE = CELL * (GLYPH_SIZE + 2);
const X = 80;

export const GET: APIRoute<{ post: CollectionEntry<"blog"> }> = ({ props }) => {
	const { id, data } = props.post;
	const { seed, paths } = glyph(id);
	const lines = wrap(data.title, 34, 3);
	const lead = 74;
	const last = 476;
	const title = lines
		.map(
			(l, i) =>
				`<text x="${X}" y="${last - (lines.length - 1 - i) * lead}">${esc(l)}</text>`,
		)
		.join("");

	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<style>${fonts}.m{font:400 15px M,monospace;letter-spacing:.08em}.t{font:350 64px S,Georgia,serif;letter-spacing:-.02em;fill:#eee8de}</style>
<rect width="${W}" height="${H}" fill="#0d0c0b"/>
<rect x="40.5" y="40.5" width="${W - 81}" height="${H - 81}" fill="none" stroke="#292623"/>
<rect x="${X}" y="${X}" width="${TILE}" height="${TILE}" fill="#161514" stroke="#292623"/>
<g transform="translate(${X + CELL} ${X + CELL}) scale(${CELL})" shape-rendering="crispEdges">
<path d="${paths[0]}" fill="#6ccfe0"/><path d="${paths[1]}" fill="#2f5258"/><path d="${paths[2]}" fill="#504b45"/>
</g>
<text class="m" x="${W - X}" y="${X + 14}" text-anchor="end" fill="#6ccfe0">NOTEBOOK</text>
<text class="m" x="${W - X}" y="${X + 40}" text-anchor="end" fill="#8a8276">ryodeushii.github.io</text>
<text class="m" x="${W - X}" y="${X + TILE}" text-anchor="end" fill="#8a8276">GLYPH ${seedLabel(seed)}</text>
<g class="t">${title}</g>
<text class="m" x="${X}" y="${H - 72}" fill="#a49c90">${esc(profile.name.toUpperCase())}</text>
<text class="m" x="${W - X}" y="${H - 72}" text-anchor="end" fill="#a49c90">${esc(formatDate(data.pubDate).toUpperCase())}</text>
</svg>`;

	return new Response(svg, {
		headers: { "Content-Type": "image/svg+xml" },
	});
};
