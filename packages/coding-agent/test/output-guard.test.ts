import { afterEach, expect, it } from "vitest";
import { restoreStdout, takeOverStdout } from "../src/core/output-guard.ts";

const originalStderrWrite = process.stderr.write;

afterEach(() => {
	restoreStdout();
	process.stderr.write = originalStderrWrite;
});

it("preserves binary chunks when stdout is redirected to stderr", () => {
	const chunks: Array<string | Uint8Array> = [];
	process.stderr.write = ((chunk: string | Uint8Array) => {
		chunks.push(chunk);
		return true;
	}) as typeof process.stderr.write;
	takeOverStdout();
	process.stdout.write(Uint8Array.of(65, 66));
	expect(Array.from(chunks[0] as Uint8Array)).toEqual([65, 66]);
});
