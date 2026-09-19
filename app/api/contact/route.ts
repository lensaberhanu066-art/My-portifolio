
import { NextResponse } from "next/server";
import { getSupabase } from "../../../lib/supabase";

type ContactPayload = {
	name?: unknown;
	email?: unknown;
	message?: unknown;
};

type ValidContactPayload = {
	name: string;
	email: string;
	message: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidContactPayload(payload: ContactPayload): payload is ValidContactPayload {
	return (
		typeof payload.name === "string" &&
		payload.name.trim().length >= 2 &&
		payload.name.trim().length <= 100 &&
		typeof payload.email === "string" &&
		emailPattern.test(payload.email.trim()) &&
		typeof payload.message === "string" &&
		payload.message.trim().length >= 10 &&
		payload.message.trim().length <= 5000
	);
}

export async function POST(request: Request) {
	let payload: ContactPayload;

	try {
		payload = (await request.json()) as ContactPayload;
	} catch {
		return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
	}

	if (!isValidContactPayload(payload)) {
		return NextResponse.json(
			{ error: "Enter a valid name, email address, and message of at least 10 characters." },
			{ status: 400 },
		);
	}

	try {
		const { error } = await getSupabase().from("message").insert({
			name: payload.name.trim(),
			email: payload.email.trim().toLowerCase(),
			message: payload.message.trim(),
		});

		if (error) {
			console.error("Failed to save contact message:", JSON.stringify({
				code: error.code,
				message: error.message,
				details: error.details,
				hint: error.hint,
			}));
			return NextResponse.json({ error: "Failed to save your message." }, { status: 500 });
		}
	} catch (error) {
		console.error("Contact database is not configured:", error);
		return NextResponse.json({ error: "The contact service is not configured." }, { status: 500 });
	}

	return NextResponse.json({ message: "Your message was received." }, { status: 201 });
}