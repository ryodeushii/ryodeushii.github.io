import data from "../data/schemes.json";

/** Roles come from the color-schemes skill's palette.py; anchors are stored hexes, never adjusted. */
export const schemes = data;

/** The page's window.name carries the scheme, so it survives navigation inside a comparison frame. */
export const SCHEME_PREFIX = "scheme:";

/** Screen only: print keeps the site's black-on-white rules. */
export const schemeCss = `@media screen{${schemes
	.map(({ id, light, roles: r }) => {
		const vars = {
			bg: r.bg,
			surface: r.surface,
			raised: r.surface,
			border: r.border,
			"border-strong": `color-mix(in oklab, ${r.border} 70%, ${r.text})`,
			text: r.text,
			display: r.display,
			muted: `color-mix(in oklab, ${r["text-muted"]} 55%, ${r.text})`,
			faint: r["text-muted"],
			accent: r.accent,
			"accent-soft": `color-mix(in srgb, ${r.accent} 14%, transparent)`,
			"accent-text": r["accent-text"],
			"accent-mark": r["accent-mark"],
			"on-accent": r["on-accent"],
			plane: r.plane,
			"plane-ink": r["plane-ink"],
			"plane-accent": r["plane-accent"],
			// Code (light-ink syntax theme) and translucent screenshots need a dark backing on light schemes too.
			"media-bg": light ? "#161514" : r.surface,
			"link-line": "var(--border-strong)",
			"dialog-border": "var(--border-strong)",
			shade: light ? "0.4" : "1",
		};
		const root = `:root[data-scheme="${id}"]`;
		const body = Object.entries(vars)
			.map(([k, v]) => `--${k}:${v}`)
			.join(";");
		return `${root}{${body};color-scheme:${light ? "light" : "dark"}}`;
	})
	.join("")}
:root[data-scheme] .btn-primary{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
:root[data-scheme] .btn-primary:hover{background:var(--text);border-color:var(--text);color:var(--bg)}}`;
