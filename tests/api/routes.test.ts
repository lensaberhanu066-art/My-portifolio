import { beforeEach, describe, expect, it, vi } from "vitest";

const { insert, rateLimit } = vi.hoisted(() => ({
	insert: vi.fn(),
	rateLimit: vi.fn(),
}));

vi.mock("../../lib/env", () => ({
	getSupabaseEnv: () => ({ isConfigured: true }),
}));

vi.mock("../../lib/rate-limit", () => ({
	getClientIp: () => "test-client",
	rateLimit,
}));

vi.mock("../../lib/supabase", () => ({
	getSupabase: () => ({ from: () => ({ insert }) }),
}));

import { GET as getHealth } from "../../app/api/health/route";
import { GET as getProjects } from "../../app/api/projects/route";
import { POST as postContact } from "../../app/api/contact/route";
import { projects } from "../../lib/data/projects";

const validPayload = {
	name: "Ada Lovelace",
	email: "ADA@example.com",
	message: "I would like to discuss a project.",
};

function contactRequest(body: string) {
	return new Request("http://localhost/api/contact", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body,
	});
}

describe("API routes", () => {
	beforeEach(() => {
		insert.mockReset();
		insert.mockResolvedValue({ error: null });
		rateLimit.mockReset();
		rateLimit.mockReturnValue({ success: true });
	});

	it("returns the health status and service configuration shape", async () => {
		const response = await getHealth();
		const body = await response.json();

		expect(response.status).toBe(200);
		expect(body).toMatchObject({
			status: "ok",
			services: { supabase: "configured" },
		});
		expect(Number.isNaN(Date.parse(body.timestamp))).toBe(false);
	});

	it("returns the expected public project API structure", async () => {
		const response = await getProjects();
		const body = await response.json();

		expect(response.status).toBe(200);
		expect(body.count).toBe(projects.length);
		expect(body.projects[0]).toMatchObject({
			slug: projects[0].slug,
			title: projects[0].title,
			description: projects[0].shortDescription,
			tags: projects[0].tags,
			status: projects[0].status,
		});
		expect(body.projects[0]).not.toHaveProperty("caseStudy");
	});

	it("rejects invalid contact submissions without calling the database", async () => {
		const response = await postContact(contactRequest(JSON.stringify({ ...validPayload, email: "invalid" })));
		const body = await response.json();

		expect(response.status).toBe(400);
		expect(body.error).toBe("Enter a valid email address.");
		expect(insert).not.toHaveBeenCalled();
	});

	it("rejects malformed JSON without calling the database", async () => {
		const response = await postContact(contactRequest("{"));
		const body = await response.json();

		expect(response.status).toBe(400);
		expect(body.error).toBe("Request body must be valid JSON.");
		expect(insert).not.toHaveBeenCalled();
	});

	it("accepts valid contact submissions and saves normalized fields", async () => {
		const response = await postContact(contactRequest(JSON.stringify(validPayload)));
		const body = await response.json();

		expect(response.status).toBe(201);
		expect(body.message).toBe("Your message was received.");
		expect(insert).toHaveBeenCalledWith({
			name: "Ada Lovelace",
			email: "ada@example.com",
			message: "I would like to discuss a project.",
		});
	});
});
