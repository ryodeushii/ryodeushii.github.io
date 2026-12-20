import { profile } from "./cv";

export const site = {
	title: "Evgeny Kapusta (ryodeushii)",
	description:
		"Evgeny Kapusta (ryodeushii), senior software engineer in Warsaw. I build IoT backends, write keyboard firmware and reverse-engineer USB devices.",
};

/** Primary pages: drives the header nav and the palette's Pages group (via `linkedPages`). */
export const pages = [
	{ label: "Home", href: "/", note: "overview" },
	{ label: "Projects", href: "/projects/", note: "index of work" },
	{ label: "Blog", href: "/blog/", note: "engineering notes" },
	{ label: "CV", href: "/cv/", note: "work experience and skills" },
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
		desc: "The tools I use to write, review and ship code with AI assistance.",
		layer: "L04",
	},
	{
		n: "II",
		title: "Agent harnesses",
		desc: "How coding agents are wired: tools, context, permissions and subagents.",
		layer: "L04",
	},
	{
		n: "III",
		title: "AI-driven development",
		desc: "How I plan, review and test changes when an agent writes most of the diff.",
		layer: "L04",
	},
	{
		n: "IV",
		title: "AI models",
		desc: "Which models work well for which engineering tasks, and where they fall short.",
		layer: "L04",
	},
	{
		n: "V",
		title: "Harness tuning",
		desc: "Experiments with prompts, skills and agent settings, and how they change results.",
		layer: "L04",
	},
	{
		n: "VI",
		title: "Hardware",
		desc: "Firmware, USB and HID protocols, test equipment and 3D printing.",
		layer: "L02",
	},
	{
		n: "VII",
		title: "PC hardware, overclocking and tuning",
		desc: "Memory voltages, BIOS profiles and stability testing.",
		layer: "L02",
	},
];
