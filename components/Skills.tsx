const skillGroups = [
	{
		title: "Frontend",
		skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS"],
	},
	{
		title: "Backend & data",
		skills: ["Python", "PostgreSQL", "Prisma"],
	},
];

const mindDockTechs = new Set(["React", "Next.js", "TypeScript", "PostgreSQL", "Prisma"]);

export default function Skills() {
	return (
		<section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="skills-heading">
			<div className="section-heading text-center sm:text-left">
				<h2 id="skills-heading" className="text-3xl font-bold text-foreground sm:text-4xl">
					Skills & Technologies
				</h2>
			</div>

			<div className="mt-10 grid gap-5 md:grid-cols-2">
				{skillGroups.map(({ title, skills }) => (
					<section key={title} className="card-interactive p-6" aria-label={title}>
						<h3 className="text-lg font-semibold text-foreground">{title}</h3>
						<ul className="mt-4 flex flex-wrap gap-2">
							{skills.map((skill) => (
								<li
									key={skill}
									className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2 text-sm text-muted"
								>
									{skill}
									{mindDockTechs.has(skill)}
								</li>
							))}
						</ul>
					</section>
				))}
			</div>
		</section>
	);
}
