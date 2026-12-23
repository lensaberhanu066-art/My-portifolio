const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactInput = {
	name?: unknown;
	email?: unknown;
	message?: unknown;
	website?: unknown;
};

export type ValidContactInput = {
	name: string;
	email: string;
	message: string;
};

function isContactInput(payload: unknown): payload is ContactInput {
	return typeof payload === "object" && payload !== null && !Array.isArray(payload);
}

export function parseContactInput(payload: unknown):
	| { ok: true; data: ValidContactInput }
	| { ok: false; error: string } {
	if (!isContactInput(payload)) {
		return { ok: false, error: "Request body must be a JSON object." };
	}

	if (typeof payload.website === "string" && payload.website.trim().length > 0) {
		return { ok: false, error: "Unable to process your request." };
	}

	if (typeof payload.name !== "string" || payload.name.trim().length < 2 || payload.name.trim().length > 100) {
		return { ok: false, error: "Enter a name between 2 and 100 characters." };
	}

	if (
		typeof payload.email !== "string" ||
		payload.email.trim().length > 254 ||
		!emailPattern.test(payload.email.trim())
	) {
		return { ok: false, error: "Enter a valid email address." };
	}

	if (
		typeof payload.message !== "string" ||
		payload.message.trim().length < 10 ||
		payload.message.trim().length > 5000
	) {
		return { ok: false, error: "Enter a message between 10 and 5000 characters." };
	}

	return {
		ok: true,
		data: {
			name: payload.name.trim(),
			email: payload.email.trim().toLowerCase(),
			message: payload.message.trim(),
		},
	};
}
