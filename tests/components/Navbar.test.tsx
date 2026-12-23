import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Navbar from "../../components/Navbar";

const { pathname } = vi.hoisted(() => ({ pathname: vi.fn(() => "/contact") }));

vi.mock("next/navigation", () => ({
	usePathname: pathname,
}));

vi.mock("next/link", () => ({
	default: ({
		href,
		children,
		onClick,
		...props
	}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
		<a
			href={href}
			{...props}
			onClick={(event) => {
				onClick?.(event);
				event.preventDefault();
			}}
		>
			{children}
		</a>
	),
}));

describe("Navbar", () => {
	beforeEach(() => {
		pathname.mockReturnValue("/contact");
	});

	it("opens the mobile menu and closes it with Escape, returning focus to the toggle", () => {
		render(<Navbar />);

		const toggle = screen.getByRole("button", { name: "Open navigation menu" });
		fireEvent.click(toggle);

		expect(toggle.getAttribute("aria-expanded")).toBe("true");
		const mobileNavigation = screen.getByRole("navigation", { name: "Mobile navigation" });
		expect(mobileNavigation).toBeTruthy();
		expect(within(mobileNavigation).getByRole("link", { name: "Contact" }).getAttribute("aria-current")).toBe("page");

		fireEvent.keyDown(document, { key: "Escape" });

		expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).toBeNull();
		expect(screen.getByRole("button", { name: "Open navigation menu" }).getAttribute("aria-expanded")).toBe("false");
		expect(document.activeElement).toBe(toggle);
	});

	it("closes the mobile menu after selecting a navigation link", () => {
		render(<Navbar />);
		fireEvent.click(screen.getByRole("button", { name: "Open navigation menu" }));

		const mobileNavigation = screen.getByRole("navigation", { name: "Mobile navigation" });
		fireEvent.click(within(mobileNavigation).getByRole("link", { name: "Projects" }));

		expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).toBeNull();
	});
});
