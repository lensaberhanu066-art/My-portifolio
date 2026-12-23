import { jsonError, jsonOk } from "../../../lib/api-response";
import { getSupabase } from "../../../lib/supabase";
import { getClientIp, rateLimit } from "../../../lib/rate-limit";
import { parseContactInput } from "../../../lib/validation/contact";

export async function POST(request: Request) {
	const ip = getClientIp(request);
	const limited = rateLimit(`contact:${ip}`);

	if (!limited.success) {
		return jsonError("Too many requests. Please try again later.", 429, {
			retryAfterSec: limited.retryAfterSec,
		});
	}

	let payload: unknown;

	try {
		payload = await request.json();
	} catch {
		return jsonError("Request body must be valid JSON.", 400);
	}

	const parsed = parseContactInput(payload);
	if (!parsed.ok) {
		return jsonError(parsed.error, 400);
	}

	try {
		const { error } = await getSupabase().from("message").insert(parsed.data);

		if (error) {
			const upstreamUnavailable = !error.code;
			console.error("Failed to save contact message:", {
				code: error.code ?? "unknown",
				name: error.name,
			});
			return upstreamUnavailable
				? jsonError("The contact service is temporarily unavailable.", 503)
				: jsonError("Failed to save your message.", 500);
		}
	} catch (error) {
		console.error("Contact database is not configured:", error);
		return jsonError("The contact service is not configured.", 503);
	}

	return jsonOk({ message: "Your message was received." }, 201);
}
