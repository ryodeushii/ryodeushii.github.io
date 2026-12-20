import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
	loader: glob({ base: "./src/content/blog", pattern: "**/[^_]*.{md,mdx}" }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
});

const projects = defineCollection({
	loader: glob({
		base: "./src/content/projects",
		pattern: "**/[^_]*.{md,mdx}",
	}),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			tagline: z.string(),
			/** `owner/name` on GitHub. */
			repo: z.string(),
			/** False while the repository is still private: no live stats, no repo link. */
			published: z.boolean().default(true),
			demo: z.url().optional(),
			/** Branch the repo link opens on, when it is not the default branch. */
			branch: z.string().optional(),
			/** Code-generated figure drawn for the project (see src/lib/figures.ts). */
			figure: z.enum(["keymap", "scope", "meters", "hex", "flags"]),
			/**
			 * Product screenshots, paths relative to the entry. The first one replaces the
			 * generated figure on the project page; the rest form the gallery.
			 */
			screenshots: z
				.array(z.object({ src: image(), alt: z.string(), caption: z.string() }))
				.default([]),
			stack: z.array(z.string()),
			order: z.number(),
		}),
});

export const collections = { blog, projects };
