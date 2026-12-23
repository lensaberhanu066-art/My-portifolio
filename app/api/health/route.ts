import { jsonOk } from "../../../lib/api-response";
import { getSupabaseEnv } from "../../../lib/env";

export async function GET() {
	const supabase = getSupabaseEnv();

	return jsonOk({
		status: "ok",
		timestamp: new Date().toISOString(),
		services: {
			supabase: supabase.isConfigured ? "configured" : "missing",
		},
	});
}
