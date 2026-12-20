import { getCollection } from "astro:content";
import { pages } from "../data/site";

/** Published posts, newest first. Drafts show in `astro dev` only. */
export async function getPosts() {
	const posts = await getCollection(
		"blog",
		({ data }) => import.meta.env.DEV || !data.draft,
	);
	return posts.sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
}

/**
 * Whether the blog is linked anywhere. /blog/ and /rss.xml always build, but stay unlinked
 * until the first post is published.
 */
export async function hasPosts() {
	return (await getPosts()).length > 0;
}

/** Primary pages to link in the nav and palette: Blog joins once a post exists. */
export async function linkedPages() {
	const blog = await hasPosts();
	return pages.filter((p) => blog || p.href !== "/blog/");
}
