import Link from "next/link";

export default function NotFound() {
	return (
		<div className="mx-auto flex max-w-lg flex-col items-center px-6 py-24 text-center">
			<p className="text-sm font-medium text-primary">404</p>
			<h1 className="mt-2 text-3xl font-bold text-foreground">Page not found</h1>
			<p className="mt-3 text-muted">The page you are looking for does not exist or was moved.</p>
			<Link href="/" className="btn-primary mt-8">
				Back to home
			</Link>
		</div>
	);
}
