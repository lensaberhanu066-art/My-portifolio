"use client";

import { useMemo, useState } from "react";
import type { Project } from "../lib/data/projects";
import ProjectCard from "./ProjectCard";
import RevealOnScroll from "./RevealOnScroll";

type Props = {
	projects: Project[];
	tags: string[];
};

export default function ProjectFilter({ projects, tags }: Props) {
	const [activeTag, setActiveTag] = useState<string | null>(null);

	const filtered = useMemo(() => {
		if (!activeTag) return projects;
		return projects.filter((p) => p.tags.includes(activeTag));
	}, [projects, activeTag]);

	return (
		<>
			<div className="mt-8 flex flex-wrap gap-2">
				<button
					type="button"
					onClick={() => setActiveTag(null)}
					className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
						activeTag === null
							? "border-primary bg-primary/15 text-accent"
							: "border-border text-muted hover:border-primary/40 hover:text-foreground"
					}`}
				>
					All
				</button>
				{tags.map((tag) => (
					<button
						key={tag}
						type="button"
						onClick={() => setActiveTag(tag)}
						className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
							activeTag === tag
								? "border-primary bg-primary/15 text-accent"
								: "border-border text-muted hover:border-primary/40 hover:text-foreground"
						}`}
					>
						{tag}
					</button>
				))}
			</div>

			<div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
				{filtered.map((p, i) => (
					<RevealOnScroll key={p.slug} delay={i * 80}>
						<ProjectCard
							title={p.title}
							description={p.description}
							tags={p.tags}
							url={p.url}
							github={p.github}
							images={p.images}
							imageDescriptions={p.imageDescriptions}
							status={p.status}
							caseStudyHref={p.caseStudy ? `/projects/${p.slug}` : undefined}
						/>
					</RevealOnScroll>
				))}
			</div>

			{filtered.length === 0 && (
				<p className="mt-10 text-center text-muted">No projects match this filter yet.</p>
			)}
		</>
	);
}
