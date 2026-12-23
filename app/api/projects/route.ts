import { jsonOk } from "../../../lib/api-response";
import { projects } from "../../../lib/data/projects";

export async function GET() {
	return jsonOk({
		count: projects.length,
		projects: projects.map(({ slug, title, shortDescription, tags, url, github, featured, status }) => ({
			slug,
			title,
			description: shortDescription,
			tags,
			url,
			github,
			featured,
			status,
		})),
	});
}
