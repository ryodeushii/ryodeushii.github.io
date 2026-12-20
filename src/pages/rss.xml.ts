import { getCollection } from "astro:content";
import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { profile } from "../data/cv";

export async function GET(context: APIContext) {
	const posts = (await getCollection("blog", ({ data }) => !data.draft)).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
	return rss({
		title: `${profile.name}: notebook`,
		description:
			"Engineering notes on coding agents, AI models, firmware, hardware experiments and PC tuning.",
		site: context.site ?? "https://ryodeushii.github.io",
		trailingSlash: true,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			categories: post.data.tags,
			link: `/blog/${post.id}/`,
		})),
		customData: "<language>en</language>",
	});
}
