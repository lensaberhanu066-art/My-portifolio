import { createClient } from "@supabase/supabase-js";
import { assertSupabaseEnv } from "./env";

export function getSupabase() {
	const { url, key } = assertSupabaseEnv();
	return createClient(url, key, {
		auth: {
			autoRefreshToken: false,
			persistSession: false,
		},
	});
}
