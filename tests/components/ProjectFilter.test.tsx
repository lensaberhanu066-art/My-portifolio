import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { Project } from "../../lib/data/projects";
import ProjectFilter from "../../components/ProjectFilter";

vi.mock("../../components/RevealOnScroll", () => ({
	default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock("../../components/ProjectCard", () => ({
	default: ({ title }: { title: string }) => <article>{title}</article>,
}));

const projects: Project[] = [
	{
		slug: "frontend-project",
		title: "Frontend Project",
		description: "A frontend example.",
		shortDescription: "Frontend example",
		tags: ["React"],
		status: "live",
	},
	{
		slug: "database-project",
		title: "Database Project",
		description: "A database example.",
		shortDescription: "Database example",
		tags: ["PostgreSQL"],
		status: "in-progress",
	},
];

describe("ProjectFilter", () => {
	it("filters projects by tag and restores all projects", () => {
		render(<ProjectFilter projects={projects} tags={["React", "PostgreSQL"]} />);

		fireEvent.click(screen.getByRole("button", { name: "React" }));
		expect(screen.getByText("Frontend Project")).toBeTruthy();
		expect(screen.queryByText("Database Project")).toBeNull();

		fireEvent.click(screen.getByRole("button", { name: "All" }));
		expect(screen.getByText("Frontend Project")).toBeTruthy();
		expect(screen.getByText("Database Project")).toBeTruthy();
	});

	it("shows an empty state when no projects have the selected tag", () => {
		render(<ProjectFilter projects={projects} tags={["Python"]} />);

		fireEvent.click(screen.getByRole("button", { name: "Python" }));
		expect(screen.getByText("No projects match this filter yet.")).toBeTruthy();
	});
});
