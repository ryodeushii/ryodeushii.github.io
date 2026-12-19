const dateFmt = new Intl.DateTimeFormat("en-GB", {
	day: "numeric",
	month: "short",
	year: "numeric",
	timeZone: "UTC",
});

/** "20 Dec 2026"; build-time dates render in UTC so output does not depend on the build machine. */
export const formatDate = (d: Date) => dateFmt.format(d);

export const plural = (n: number, one: string, many: string) =>
	`${n} ${n === 1 ? one : many}`;

/** "Jan 2023" → "2023", "Present" → "now". */
export const yearOf = (d: string) => (d === "Present" ? "now" : d.slice(-4));

/** Year span for a role: "2021 — 2023", or a single year when start and end match. */
export function yearSpan(start: string, end: string) {
	const a = yearOf(start);
	const b = yearOf(end);
	return a === b ? a : `${a} — ${b}`;
}
