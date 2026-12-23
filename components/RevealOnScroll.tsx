import type { ReactNode } from "react";

type Props = {
	children: ReactNode;
	className?: string;
};

// Keep the existing layout wrapper while omitting scroll-triggered motion.
export default function RevealOnScroll({ children, className = "" }: Props) {
	return <div className={className}>{children}</div>;
}
