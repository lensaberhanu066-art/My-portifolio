import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createPageMetadata } from "../../../lib/seo";
import { getProjectBySlug, projects } from "../../../lib/data/projects";

type Props = {
	params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
	return projects.filter((project) => project.caseStudy).map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
	const { slug } = await params;
	const project = getProjectBySlug(slug);

	if (!project?.caseStudy) {
		return createPageMetadata({
			title: "Project not found",
			description: "The requested project case study could not be found.",
		});
	}

	return createPageMetadata({
		title: `${project.title} Case Study`,
		description: project.description,
		path: `/projects/${project.slug}`,
	});
}

export default async function ProjectCaseStudy({ params }: Props) {
	const { slug } = await params;
	const project = getProjectBySlug(slug);

	if (!project?.caseStudy) {
		notFound();
	}

	const { caseStudy } = project;

	return (
		<article className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
			<Link
				href="/projects"
				className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-accent"
			>
				<span aria-hidden="true">←</span> All projects
			</Link>

			<header className="mt-8">
				<p className="text-sm font-semibold uppercase tracking-wide text-primary">Project case study</p>
				<div className="mt-3 flex flex-wrap items-center gap-3">
					<h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{project.title}</h1>
					<span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
						Live
					</span>
				</div>
				<p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">{project.description}</p>
				<div className="mt-6 flex flex-wrap gap-3">
					{project.url && (
						<a className="btn-primary" href={project.url} target="_blank" rel="noreferrer">
							Visit live app <span className="ml-2" aria-hidden="true">↗</span>
						</a>
					)}
					{project.github && (
						<a
							className="btn-secondary"
							href={`https://github.com/${project.github}`}
							target="_blank"
							rel="noreferrer"
						>
							View source code <span className="ml-2" aria-hidden="true">↗</span>
						</a>
					)}
				</div>
				<ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
					{project.tags.map((tag) => (
						<li key={tag} className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted">
							{tag}
						</li>
					))}
				</ul>
			</header>

			<section className="mt-12" aria-labelledby="screenshots-heading">
				<h2 id="screenshots-heading" className="text-2xl font-semibold text-foreground">
					Application screens
				</h2>
				<div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
					{project.images?.map((image, index) => {
						const screenNames = ["Dashboard", "Tasks", "Diary", "Notes"];
						const screenName = screenNames[index] ?? `Screen ${index + 1}`;

						return (
							<figure key={image} className="overflow-hidden rounded-2xl border border-border bg-card p-2">
								<div className="relative aspect-[23/10] overflow-hidden rounded-xl bg-background">
									<Image
										src={image}
										alt={`${project.title} ${screenName.toLowerCase()} screen`}
										fill
										sizes="(max-width: 768px) calc(100vw - 4rem), 478px"
										className="object-contain"
									/>
								</div>
								<figcaption className="px-2 py-3 text-sm font-medium text-muted">{screenName}</figcaption>
							</figure>
						);
					})}
				</div>
			</section>

			<div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
				<section aria-labelledby="problem-heading">
					<h2 id="problem-heading" className="text-2xl font-semibold text-foreground">
						The problem
					</h2>
					<p className="mt-4 leading-relaxed text-muted">{caseStudy.problem}</p>
				</section>
				<section aria-labelledby="goals-heading">
					<h2 id="goals-heading" className="text-2xl font-semibold text-foreground">
						Goals
					</h2>
					<ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted">
						{caseStudy.goals.map((goal) => <li key={goal}>{goal}</li>)}
					</ul>
				</section>
			</div>

			<section className="mt-14" aria-labelledby="features-heading">
				<h2 id="features-heading" className="text-2xl font-semibold text-foreground">
					Features
				</h2>
				<ul className="mt-5 grid gap-3 sm:grid-cols-2">
					{caseStudy.features.map((feature) => (
						<li key={feature} className="card-interactive p-5 leading-relaxed text-muted">
							{feature}
						</li>
					))}
				</ul>
			</section>

			<section className="mt-14" aria-labelledby="architecture-heading">
				<h2 id="architecture-heading" className="text-2xl font-semibold text-foreground">
					Technologies & architecture
				</h2>
				<p className="mt-3 max-w-3xl leading-relaxed text-muted">
					The application combines a typed web interface with a relational data layer and server-side request protections.
				</p>
				<dl className="mt-5 grid gap-3 sm:grid-cols-2">
					{caseStudy.architecture.map(({ layer, details }) => (
						<div key={layer} className="card-interactive p-5">
							<dt className="font-semibold text-foreground">{layer}</dt>
							<dd className="mt-2 leading-relaxed text-muted">{details}</dd>
						</div>
					))}
				</dl>
			</section>

			<section className="mt-14" aria-labelledby="challenges-heading">
				<h2 id="challenges-heading" className="text-2xl font-semibold text-foreground">
					Engineering challenges & solutions
				</h2>
				<div className="mt-5 space-y-4">
					{caseStudy.challenges.map(({ challenge, solution }) => (
						<div key={challenge} className="card-interactive p-5">
							<h3 className="font-semibold text-foreground">{challenge}</h3>
							<p className="mt-2 leading-relaxed text-muted">{solution}</p>
						</div>
					))}
				</div>
			</section>

			<section className="mt-14" aria-labelledby="next-steps-heading">
				<h2 id="next-steps-heading" className="text-2xl font-semibold text-foreground">
					What I would improve next
				</h2>
				<ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted">
					{caseStudy.nextSteps.map((step) => <li key={step}>{step}</li>)}
				</ul>
			</section>
		</article>
	);
}
