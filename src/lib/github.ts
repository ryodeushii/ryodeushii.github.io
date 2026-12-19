export interface RepoStats {
	stars: number;
	forks: number;
	pushedAt: Date;
	latestRelease?: { tag: string; url: string };
}

const cache = new Map<string, Promise<RepoStats>>();

async function gh<T>(path: string): Promise<T | undefined> {
	const headers: Record<string, string> = {
		Accept: "application/vnd.github+json",
	};
	// Astro exposes the build environment (including CI's GITHUB_TOKEN) to server code here.
	const token: string | undefined = import.meta.env.GITHUB_TOKEN;
	if (token) headers.Authorization = `Bearer ${token}`;
	const res = await fetch(`https://api.github.com/${path}`, { headers });
	if (res.status === 404) return undefined;
	if (!res.ok)
		throw new Error(`GitHub API ${path}: ${res.status} ${res.statusText}`);
	return (await res.json()) as T;
}

async function load(repo: string): Promise<RepoStats> {
	const [info, release] = await Promise.all([
		gh<{ stargazers_count: number; forks_count: number; pushed_at: string }>(
			`repos/${repo}`,
		),
		gh<{ tag_name: string; html_url: string }>(`repos/${repo}/releases/latest`),
	]);
	if (!info) throw new Error(`GitHub repo ${repo} not found or private`);
	return {
		stars: info.stargazers_count,
		forks: info.forks_count,
		pushedAt: new Date(info.pushed_at),
		latestRelease: release && { tag: release.tag_name, url: release.html_url },
	};
}

/** Fetched once per build; a failed request fails the build rather than shipping stale numbers. */
export function repoStats(repo: string): Promise<RepoStats> {
	let stats = cache.get(repo);
	if (!stats) {
		stats = load(repo);
		cache.set(repo, stats);
	}
	return stats;
}
