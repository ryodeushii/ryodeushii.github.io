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
			status: "Preparing",
			title: "NuPhy firmware 2.0.0",
			note: "On Halo boards, a dedicated driver thread now sends LED frames, so lighting can't stall the key scan. The firmware also checks RF frame lengths, and the build is pinned to QMK 0.34.8.",
			href: "/projects/qmk-firmware/",
		},
		{
			status: "Tuning",
			title: "Holdoff calibration",
			note: "Chasing zero drift on the 6204BD. I'm measuring offsets after cold starts and reconnects for each channel and voltage range, and checking them against the Windows driver's voltage scaling before I write any further corrections to the scope.",
			href: "/projects/holdoff/",
		},
	],
};
