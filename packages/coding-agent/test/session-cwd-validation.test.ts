import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { getMissingSessionCwdIssue } from "../src/core/session-cwd.ts";

it("detects a persisted session cwd that is not a directory", () => {
	const dir = mkdtempSync(join(tmpdir(), "pi-session-cwd-file-"));
	try {
		const cwdFile = join(dir, "cwd-file");
		writeFileSync(cwdFile, "not a directory");
		const issue = getMissingSessionCwdIssue(
			{ getSessionFile: () => join(dir, "session.jsonl"), getCwd: () => cwdFile },
			dir,
		);
		expect(issue?.sessionCwd).toBe(cwdFile);
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
});
