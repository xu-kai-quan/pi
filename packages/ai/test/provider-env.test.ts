import { afterEach, expect, it } from "vitest";
import { getProviderEnvValue } from "../src/utils/provider-env.ts";

const key = "PI_PROVIDER_ENV_TEST_KEY";
const originalValue = process.env[key];

afterEach(() => {
	if (originalValue === undefined) delete process.env[key];
	else process.env[key] = originalValue;
});

it("lets an empty scoped value shadow the process environment", () => {
	process.env[key] = "ambient";
	expect(getProviderEnvValue(key, { [key]: "" })).toBeUndefined();
});
