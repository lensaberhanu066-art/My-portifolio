export default function Loading() {
	return (
		<div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-24" aria-live="polite" aria-busy="true">
			<div className="h-10 w-2/3 max-w-md animate-pulse rounded-lg bg-card" />
			<div className="h-4 w-full max-w-xl animate-pulse rounded bg-card" />
			<div className="h-4 w-5/6 max-w-lg animate-pulse rounded bg-card" />
			<div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
				<div className="h-48 animate-pulse rounded-xl bg-card" />
				<div className="h-48 animate-pulse rounded-xl bg-card" />
			</div>
		</div>
	);
}
