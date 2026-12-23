import type { Metadata } from "next";
import { siteConfig } from "./data/site";

type PageSeo = {
	title?: string;
	description?: string;
	path?: string;
};

export function createPageMetadata({ title, description, path = "" }: PageSeo = {}): Metadata {
	const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;
	const pageDescription = description ?? siteConfig.description;
	const url = `${siteConfig.url}${path}`;

	return {
		title: pageTitle,
		description: pageDescription,
		metadataBase: new URL(siteConfig.url),
		openGraph: {
			title: pageTitle,
			description: pageDescription,
			url,
			siteName: siteConfig.name,
			type: "website",
			locale: "en_US",
		},
		twitter: {
			card: "summary_large_image",
			title: pageTitle,
			description: pageDescription,
		},
		alternates: {
			canonical: url,
		},
		robots: {
			index: true,
			follow: true,
		},
	};
}
