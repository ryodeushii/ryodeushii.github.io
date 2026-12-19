import { type CollectionEntry, getCollection } from "astro:content";
import { type RepoStats, repoStats } from "./github";

export interface Project {
	entry: CollectionEntry<"projects">;
	id: string;
	/** Two-digit index number, "01".."05". */
	num: string;
	/** Repository name without the owner. */
	name: string;
	href: string;
	/** Undefined while the repository is private. */
	repoUrl?: string;
	releasesUrl?: string;
}

export interface ProjectWithStats extends Project {
	stats?: RepoStats;
}

export async function getProjects(): Promise<Project[]> {
	const entries = await getCollection("projects");
	return entries
		.sort((a, b) => a.data.order - b.data.order)
		.map((entry, i) => {
			const { repo, branch, published } = entry.data;
			const base = `https://github.com/${repo}`;
			return {
				entry,
				id: entry.id,
				num: String(i + 1).padStart(2, "0"),
				name: repo.split("/")[1] ?? repo,
				href: `/projects/${entry.id}/`,
				repoUrl: published
					? branch
						? `${base}/tree/${branch}`
						: base
					: undefined,
				releasesUrl: published ? `${base}/releases` : undefined,
			};
		});
}

/** Adds build-time GitHub stats; unpublished projects are never queried. */
export async function getProjectsWithStats(): Promise<ProjectWithStats[]> {
	const projects = await getProjects();
	return Promise.all(
		projects.map(async (p) => ({
			...p,
			stats: p.entry.data.published
				? await repoStats(p.entry.data.repo)
				: undefined,
		})),
	);
}

/** First sentence of the project's markdown body, as plain text. */
export function lede(entry: CollectionEntry<"projects">): string {
	const para = (entry.body ?? "").trim().split(/\n\s*\n/)[0] ?? "";
	const plain = para
		.replace(/[*_`#>]/g, "")
		.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
		.replace(/\s+/g, " ");
	return plain.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? plain;
}
