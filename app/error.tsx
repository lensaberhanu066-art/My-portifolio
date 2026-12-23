"use client";

export default function Error({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	return (
		<div className="mx-auto flex max-w-lg flex-col items-center px-6 py-24 text-center">
			<h1 className="text-2xl font-bold text-foreground">Something went wrong</h1>
			<p className="mt-3 text-sm text-muted">{error.message || "An unexpected error occurred."}</p>
			<button type="button" onClick={reset} className="btn-primary mt-6">
				Try again
			</button>
		</div>
	);
}
