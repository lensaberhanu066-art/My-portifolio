import type { MetadataRoute } from "next";
import { siteConfig } from "../lib/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
	const routes = ["", "/about", "/projects", "/contact"];

	return routes.map((path) => ({
		url: `${siteConfig.url}${path}`,
		lastModified: new Date(),
		changeFrequency: path === "" ? "weekly" : "monthly",
		priority: path === "" ? 1 : 0.8,
	}));
}
