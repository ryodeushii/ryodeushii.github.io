import { profile } from "./cv";

export const site = {
	title: "Evgeny Kapusta (ryodeushii)",
	description:
		"Evgeny Kapusta (ryodeushii): senior software engineer in Warsaw. IoT backends by day; keyboard firmware, oscilloscopes, audio interfaces and BIOS profiles after hours.",
};

/** Primary pages: drives the header nav and the palette's Pages group (via `linkedPages`). */
export const pages = [
	{ label: "Home", href: "/", note: "start" },
	{ label: "Projects", href: "/projects/", note: "index of work" },
	{ label: "Blog", href: "/blog/", note: "notes and posts" },
	{ label: "CV", href: "/cv/", note: "full experience" },
];

/** Contact links in priority order: email first. */
export const elsewhere = [
	{ label: "Email", short: profile.email, href: `mailto:${profile.email}` },
	{
		label: "GitHub",
		short: "github.com/ryodeushii",
		href: profile.links.github,
	},
	{
		label: "LinkedIn",
		short: "in/eugenekapusta",
		href: profile.links.linkedin,
	},
	{
		label: "Buy me a coffee",
		short: "buymeacoffee.com/ryodeushii",
		href: profile.links.coffee,
	},
];

/** Planned blog topics, shown on the empty /blog/ page. `layer` ties each topic to a hero layer. */
export const topics = [
	{
		n: "I",
		title: "AI tooling",
		desc: "Tools I use to write, review and ship code with models in the loop.",
		layer: "L04",
	},
	{
		n: "II",
		title: "Agent harnesses",
		desc: "How coding agents are wired: tools, context, permissions, subagents.",
		layer: "L04",
	},
	{
		n: "III",
		title: "AI-driven development",
		desc: "Working practice when an agent writes most of the diff.",
		layer: "L04",
	},
	{
		n: "IV",
		title: "Models",
		desc: "Notes on the models themselves and where each one holds up.",
		layer: "L04",
	},
	{
		n: "V",
		title: "Harness tuning",
		desc: "Prompts, skills and settings, and what changed after tuning them.",
		layer: "L04",
	},
	{
		n: "VI",
		title: "Hardware",
		desc: "Firmware, USB and HID protocols, test gear, the 3D printer.",
		layer: "L02",
	},
	{
		n: "VII",
		title: "PC hardware, overclocking & tuning",
		desc: "Memory rails, BIOS profiles, stability work.",
		layer: "L02",
	},
];
