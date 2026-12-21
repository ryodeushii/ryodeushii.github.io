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

export const topics = [
	{
		title: "Working with coding agents",
		description:
			"The tools and models I use, how I set up agents and tune their prompts and permissions, and how I plan, review and test changes they write.",
	},
	{
		title: "Firmware and hardware",
		description:
			"Experiments with keyboard firmware, USB and HID, test equipment and 3D printing, plus PC overclocking and stability testing.",
	},
];
