import { NextResponse } from "next/server";

export function jsonOk<T extends Record<string, unknown>>(body: T, status = 200) {
	return NextResponse.json(body, { status });
}

export function jsonError(message: string, status: number, extra?: Record<string, unknown>) {
	return NextResponse.json({ error: message, ...extra }, { status });
}
