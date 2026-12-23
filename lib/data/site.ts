export const siteConfig = {
	name: "Lensa Berhanu",
	title: "Lensa Berhanu | Portfolio",
	description:
		"Front-end developer portfolio — building accessible, performant web applications with Next.js, React, and TypeScript.",
	url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
	author: {
		name: "Lensa Berhanu",
		jobTitle: "Front-end Developer",
	},
} as const;

export const socialLinks = [
	{
		platform: "GitHub",
		username: "lensaberhanu066-art",
		href: "https://github.com/lensaberhanu066-art",
	},
	{
		platform: "LinkedIn",
		username: "lensa-berhanu-1857613a9",
		href: "https://linkedin.com/in/lensa-berhanu-1857613a9",
	},
	{
		platform: "Instagram",
		username: "ladyboss5430",
		href: "https://instagram.com/ladyboss5430",
	},
	{
		platform: "Telegram",
		username: "@Yahweh56",
		href: "https://t.me/Yahweh56",
	},
] as const;
