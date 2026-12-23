import { siteConfig } from "../lib/data/site";
import { PROFILE_IMAGE } from "../lib/constants";

export default function JsonLd() {
	const schema = {
		"@context": "https://schema.org",
		"@type": "Person",
		name: siteConfig.author.name,
		jobTitle: siteConfig.author.jobTitle,
		url: siteConfig.url,
		image: `${siteConfig.url}${PROFILE_IMAGE}`,
		sameAs: [
			"https://github.com/lensaberhanu066-art",
			"https://linkedin.com/in/lensa-berhanu-1857613a9",
			"https://instagram.com/ladyboss5430",
		],
	};

	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
		/>
	);
}
