export type Project = {
	slug: string;
	title: string;
	description: string;
	shortDescription: string;
	tags: string[];
	url?: string;
	github?: string;
	images?: string[];
	imageDescriptions?: string[];
	featured?: boolean;
	status: "live" | "in-progress" | "archived";
	caseStudy?: {
		problem: string;
		goals: string[];
		features: string[];
		architecture: { layer: string; details: string }[];
		challenges: { challenge: string; solution: string }[];
		nextSteps: string[];
	};
};

export const projects: Project[] = [
	{
		slug: "minddock",
		title: "MindDock",
		shortDescription: "A secure workspace for organizing tasks, diary entries, and project notes.",
		description:
			"MindDock is a secure full-stack personal organization platform that combines tasks, diaries, and project notes into one workspace. I built the application using Next.js, React, TypeScript, PostgreSQL, and Prisma, with authentication, protected routes, database migrations, server-side validation, and rate limiting.",
		tags: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Productivity"],
		url: "https://mind-dock-five.vercel.app/",
		github: "lensaberhanu066-art/MindDock",
		images: [
			"/images/minddock-dashboard.webp",
			"/images/minddock-tasks.webp",
			"/images/minddock-diary.webp",
			"/images/minddock-notes.webp",
		],
		imageDescriptions: [
			"MindDock dashboard with task, deadline, productivity, notes, and diary summaries",
			"MindDock tasks page with status filters, priority, due date, and progress",
			"MindDock diary page with a calendar and journal entry editor",
			"MindDock notes workspace with note categories and project ideas",
		],
		featured: true,
		status: "live",
		caseStudy: {
			problem:
				"Personal tasks, journal entries, and project ideas are easy to scatter across separate tools. MindDock brings these parts of personal organization into one workspace.",
			goals: [
				"Bring task tracking, diary writing, and project notes together in one application.",
				"Protect personal information with authentication and protected routes.",
				"Build a full-stack application with a relational database and a maintainable schema.",
			],
			features: [
				"Dashboard overview for tasks, deadlines, notes, and diary activity.",
				"Task organization with status, priority, due dates, and progress indicators.",
				"Diary interface with a calendar and writing tools.",
				"Notes workspace for personal notes, project ideas, and resources.",
				"Authentication, protected routes, server-side validation, and rate limiting.",
			],
			architecture: [
				{
					layer: "Application and UI",
					details: "Next.js with React and TypeScript for the web application and interactive interface.",
				},
				{
					layer: "Data access",
					details: "Prisma provides the application’s database access layer and migration workflow.",
				},
				{
					layer: "Persistence",
					details: "PostgreSQL stores the application’s structured data.",
				},
				{
					layer: "Request protection",
					details: "Authentication and protected routes control access; server-side validation and rate limiting protect requests.",
				},
			],
			challenges: [
				{
					challenge: "Keeping personal information available only to its authenticated owner.",
					solution:
						"MindDock uses authentication and protected routes, alongside server-side validation and rate limiting for requests.",
				},
				{
					challenge: "Maintaining the database structure as the application evolves.",
					solution:
						"Database migrations provide a controlled way to apply schema changes over time.",
				},
			],
			nextSteps: [
				"Add automated end-to-end tests for authentication, protected routes, and the main task, diary, and notes workflows.",
				"Review keyboard and screen-reader accessibility across the application.",
				"Consider a secure data export and recovery workflow for users’ personal information.",
			],
		},
	},
];

export function getFeaturedProjects(limit = 2) {
	return projects.filter((p) => p.featured).slice(0, limit);
}

export function getProjectBySlug(slug: string) {
	return projects.find((project) => project.slug === slug);
}

export function getAllProjectTags() {
	return [...new Set(projects.flatMap((p) => p.tags))].sort();
}
