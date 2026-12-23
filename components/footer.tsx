import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedin, FaTelegram } from "react-icons/fa";
import { siteConfig, socialLinks } from "../lib/data/site";

const iconMap = {
	GitHub: FaGithub,
	LinkedIn: FaLinkedin,
	Instagram: FaInstagram,
	Telegram: FaTelegram,
} as const;

export default function Footer() {
	return (
		<footer className="mt-auto w-full border-t border-border/30 bg-gradient-to-t from-card/60 to-background/80 backdrop-blur-xl">
			<div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-16">
				<div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
					<div>
						<p className="text-lg font-bold text-foreground">{siteConfig.name}</p>
						<p className="mt-2 text-sm text-muted">© {new Date().getFullYear()} All rights reserved.</p>
					</div>
					<div className="flex flex-wrap gap-6 sm:gap-8">
						{socialLinks.map(({ platform, href }) => {
							const Icon = iconMap[platform as keyof typeof iconMap];
							return (
								<Link
									key={platform}
									href={href}
									target="_blank"
									rel="noreferrer"
									className="group flex items-center gap-3 font-medium text-muted transition-all duration-300 hover:scale-110 hover:text-accent"
									title={platform}
								>
									<span className="text-2xl transition-transform group-hover:rotate-12 group-hover:scale-125 sm:text-3xl">
										{Icon ? <Icon /> : null}
									</span>
									<span className="hidden text-sm font-semibold sm:inline">{platform}</span>
								</Link>
							);
						})}
					</div>
				</div>
				<div className="border-t border-border/30 pt-8 sm:pt-10">
					<p className="text-center text-xs text-muted/70 sm:text-sm">
						Designed & built with <span className="text-primary">❤️</span> using Next.js, React, and Tailwind CSS
					</p>
				</div>
			</div>
		</footer>
	);
}
