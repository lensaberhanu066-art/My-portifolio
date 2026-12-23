import { describe, expect, it } from "vitest";
import { parseContactInput } from "../../lib/validation/contact";

describe("parseContactInput", () => {
	it("trims fields and normalizes email casing", () => {
		expect(
			parseContactInput({
				name: "  Ada Lovelace  ",
				email: " ADA@EXAMPLE.COM ",
				message: "  I would like to get in touch.  ",
			}),
		).toEqual({
			ok: true,
			data: {
				name: "Ada Lovelace",
				email: "ada@example.com",
				message: "I would like to get in touch.",
			},
		});
	});

	it.each([
		[null, "Request body must be a JSON object."],
		[[], "Request body must be a JSON object."],
		[{ name: "A", email: "ada@example.com", message: "A long enough message." }, "Enter a name between 2 and 100 characters."],
		[{ name: "Ada", email: "invalid", message: "A long enough message." }, "Enter a valid email address."],
		[{ name: "Ada", email: "ada@example.com", message: "Too short" }, "Enter a message between 10 and 5000 characters."],
		[{ name: "Ada", email: "ada@example.com", message: "A long enough message.", website: "spam" }, "Unable to process your request."],
	])("rejects invalid input %#", (payload, error) => {
		expect(parseContactInput(payload)).toEqual({ ok: false, error });
	});
});
