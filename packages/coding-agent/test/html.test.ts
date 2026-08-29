import { expect, it } from "vitest";
import { decodeHtmlEntity } from "../src/utils/html.ts";

it("rejects malformed numeric HTML entities", () => {
	expect(decodeHtmlEntity("#x41junk")).toBeUndefined();
	expect(decodeHtmlEntity("#55296")).toBeUndefined();
	expect(decodeHtmlEntity("#x41")).toBe("A");
	expect(decodeHtmlEntity("#65")).toBe("A");
});
