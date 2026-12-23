export function getSupabaseEnv() {
	const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
	const secretKey = process.env.SUPABASE_SECRET_KEY;
	return { url, secretKey, isConfigured: Boolean(url && secretKey) };
}

export function assertSupabaseEnv() {
	const { url, secretKey } = getSupabaseEnv();
	if (!url || !secretKey) {
		throw new Error(
			"Missing Supabase server configuration. Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY to .env.local.",
		);
	}
	return { url, key: secretKey };
}
