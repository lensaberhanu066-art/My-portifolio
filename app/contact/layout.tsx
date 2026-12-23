import type { ReactNode } from "react";
import { createPageMetadata } from "../../lib/seo";

export const metadata = createPageMetadata({
	title: "Contact",
	description: "Get in touch with Lensa Berhanu for collaborations and opportunities.",
	path: "/contact",
});

export default function ContactLayout({ children }: { children: ReactNode }) {
	return children;
}
