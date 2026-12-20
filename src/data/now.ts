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
			status: "Releasing",
			title: "NuPhy firmware 2.0.0",
			note: "Getting the next major release ready. The Halo LED frames now go out from a driver thread so lighting can't stall the key scan, RF frames are length-checked, and the build is pinned to QMK 0.34.8.",
			href: "/projects/qmk-firmware/",
		},
		{
			status: "Tuning",
			title: "Holdoff calibration",
			note: "Chasing zero drift on the 6204BD: measuring cold-start and reconnect offsets per channel and range, and matching the Windows driver's voltage scaling before any calibration gets written back to the scope.",
			href: "/projects/holdoff/",
		},
	],
};
