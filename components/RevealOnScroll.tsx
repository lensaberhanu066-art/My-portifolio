"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
	children: ReactNode;
	className?: string;
	delay?: number;
};

export default function RevealOnScroll({ children, className = "", delay = 0 }: Props) {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = ref.current;
		if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		if (!("IntersectionObserver" in window)) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					el.classList.add("reveal-visible");
					observer.unobserve(el);
				}
			},
			{ threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
		);

		if (el.getBoundingClientRect().top > window.innerHeight) {
			el.classList.add("reveal-pending");
		} else {
			el.classList.add("reveal-visible");
		}

		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	return (
		<div
			ref={ref}
			className={`reveal ${className}`}
			style={{ transitionDelay: `${delay}ms` }}
		>
			{children}
		</div>
	);
}
