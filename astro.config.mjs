import mdx from "@astrojs/mdx";
import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://ryodeushii.github.io",
	integrations: [mdx()],
	trailingSlash: "always",
	// The per-page CSS is small (~10 KB); inlining removes three render-blocking round trips.
	build: { inlineStylesheets: "always" },
	markdown: {
		shikiConfig: {
			// Warm, low-chroma dark theme; the background is overridden to the site surface in CSS.
			theme: "vesper",
			wrap: false,
		},
	},
});
