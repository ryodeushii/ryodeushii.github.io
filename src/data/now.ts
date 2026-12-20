/** One line of the home page "Now" block: something in progress, not a finished project. */
export interface NowItem {
	/** Short state word, shown in mono. */
	status: string;
	title: string;
	note: string;
	/** Internal page or anchor for the item, if there is one. */
	href?: string;
}

/** What the owner is working on. Bump `updated` (ISO date) whenever the list changes. */
export const now: { updated: string; items: NowItem[] } = {
	updated: "2026-12-20",
	items: [
		{
			status: "Building",
			title: "Holdoff",
			note: "Browser oscilloscope workstation for the Hantek 6204BD. Started in December 2026 and in active development.",
			href: "/projects/holdoff/",
		},
		{
			status: "Releasing",
			title: "Z790 AORUS profile reader",
			note: "Read-only TUI for Gigabyte Z790 AORUS MASTER X BIOS profiles. Getting the repository ready to go public.",
			href: "/projects/z790-aorus-profile-reader/",
		},
		{
			status: "Writing",
			title: "First notebook posts",
			note: "Starting with AI coding harnesses: how agents are wired, and what tuning them changes.",
			href: "#blog",
		},
		{
			status: "Day job",
			title: "Viessmann / Carrier Global",
			note: "IoT backend: MQTT and EMQX for millions of HVAC device events a day.",
		},
	],
};
