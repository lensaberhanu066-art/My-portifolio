import RevealOnScroll from "../../components/RevealOnScroll";
import SectionHeading from "../../components/SectionHeading";
import ProjectFilter from "../../components/ProjectFilter";
import { getAllProjectTags, projects } from "../../lib/data/projects";
import { createPageMetadata } from "../../lib/seo";

export const metadata = createPageMetadata({
	title: "Projects",
	description: "Selected projects and case studies by Lensa Berhanu.",
	path: "/projects",
});

export default function Projects() {
	return (
		<div className="mx-auto max-w-5xl px-6 py-16">
			<RevealOnScroll>
				<SectionHeading title="Projects" subtitle="Filter by technology or browse everything." />
			</RevealOnScroll>
			<ProjectFilter projects={projects} tags={getAllProjectTags()} />
		</div>
	);
}
