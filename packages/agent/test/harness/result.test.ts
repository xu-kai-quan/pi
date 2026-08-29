import { describe, expect, it } from "vitest";
import { TaggedError } from "../../src/harness/result.ts";

describe("TaggedError", () => {
	it("does not allow props to override the factory tag", () => {
		const DemoError = TaggedError("DemoError");
		const error = new DemoError({ message: "boom", _tag: "Other" });

		expect(error._tag).toBe("DemoError");
		expect(error.toJSON()._tag).toBe("DemoError");
	});
});
