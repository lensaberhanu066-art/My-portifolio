"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiGithub, FiExternalLink } from "react-icons/fi";

type Props = {
	title: string;
	description: string;
	tags?: string[];
	url?: string;
	github?: string;
	images?: string[];
	imageDescriptions?: string[];
	status?: "live" | "in-progress" | "archived";
	caseStudyHref?: string;
};

const statusLabel: Record<NonNullable<Props["status"]>, string> = {
	live: "Live",
	"in-progress": "In progress",
	archived: "Archived",
};

export default function ProjectCard({
	title,
	description,
	tags = [],
	url,
	github,
	images = [],
	imageDescriptions = [],
	status,
	caseStudyHref,
}: Props) {
	const [currentImageIndex, setCurrentImageIndex] = useState(0);
	const [announcement, setAnnouncement] = useState("");
	const currentImageDescription =
		imageDescriptions[currentImageIndex] ?? `${title} screenshot ${currentImageIndex + 1}`;

	function showImage(index: number) {
		const nextIndex = (index + images.length) % images.length;
		setCurrentImageIndex(nextIndex);
		setAnnouncement(
			`Showing screenshot ${nextIndex + 1} of ${images.length}: ${
				imageDescriptions[nextIndex] ?? `${title} screenshot ${nextIndex + 1}`
			}`,
		);
	}

	return (
		<article className="card-interactive group flex h-full flex-col overflow-hidden p-0 transition-all duration-300 hover:shadow-2xl">
			{images.length > 0 && (
				<div
					role="group"
					aria-label={`${title} screenshot gallery`}
					className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 sm:h-56"
				>
					<Image
						src={images[currentImageIndex]}
						alt={currentImageDescription}
						fill
						sizes="(max-width: 684px) 100vw, (max-width: 1064px) 50vw, 33vw"
						className="object-cover transition-transform duration-300 group-hover:scale-110"
					/>

					{images.length > 1 && (
						<>
							<button
								type="button"
								onClick={() => showImage(currentImageIndex - 1)}
								className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-all duration-200 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
								aria-label={`Show previous screenshot for ${title}`}
							>
								<span aria-hidden="true">←</span>
							</button>
							<button
								type="button"
								onClick={() => showImage(currentImageIndex + 1)}
								className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-all duration-200 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
								aria-label={`Show next screenshot for ${title}`}
							>
								<span aria-hidden="true">→</span>
							</button>

							<div className="absolute bottom-1 left-1/2 flex -translate-x-1/2">
								{images.map((_, idx) => (
									<button
										key={idx}
										type="button"
										onClick={() => showImage(idx)}
										className="flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
										aria-label={`Show screenshot ${idx + 1} of ${images.length} for ${title}`}
										aria-pressed={idx === currentImageIndex}
									>
										<span
											aria-hidden="true"
											className={`h-2 rounded-full transition-all duration-300 ${
												idx === currentImageIndex ? "w-6 bg-primary" : "w-2 bg-white/70"
											}`}
										/>
									</button>
								))}
							</div>
							<p
								className="sr-only"
								role="status"
								aria-live="polite"
								aria-atomic="true"
							>
								{announcement}
							</p>
						</>
					)}
				</div>
			)}

			<div className="flex flex-1 flex-col p-5">
				<div className="mb-3 flex items-start justify-between gap-3">
					<div className="flex-1">
						<div className="flex flex-wrap items-center gap-2">
							<h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
								{title}
							</h3>
							{status && (
								<span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent">
									{statusLabel[status]}
								</span>
							)}
						</div>
						{github && (
							<p className="mt-1 text-xs text-muted/70 font-mono flex items-center gap-1">
								<FiGithub className="inline" size={12} />
								{github}
							</p>
						)}
					</div>
					<span className="mt-1 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary">
						↗
					</span>
				</div>
				<p className="flex-1 text-sm leading-relaxed text-muted">{description}</p>
				<div className="mt-4 flex flex-wrap gap-2">
					{tags.map((t) => (
						<span
							key={t}
							className="rounded-full border border-border bg-background px-2.5 py-1 text-xs text-muted transition-colors group-hover:border-primary/30 group-hover:text-foreground"
						>
							{t}
						</span>
					))}
				</div>
				{(url || github || caseStudyHref) && (
					<div className="mt-4 flex flex-wrap gap-3">
						{url && (
							<a
								className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-all duration-200 hover:bg-primary hover:text-background hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
								href={url}
								target="_blank"
								rel="noreferrer"
							>
								Live Demo
								<FiExternalLink size={14} />
							</a>
						)}
						{caseStudyHref && (
							<Link
								className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
								href={caseStudyHref}
							>
								Read Case Study
							</Link>
						)}
						{github && (
							<a
								className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-all duration-200 hover:bg-primary hover:text-background hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
								href={`https://github.com/${github}`}
								target="_blank"
								rel="noreferrer"
							>
								<FiGithub size={16} />
								Source Code
								<FiExternalLink size={14} />
							</a>
						)}
					</div>
				)}
			</div>
		</article>
	);
}
