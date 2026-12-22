import { describe, it, expect } from "vitest";
import { assertUsable } from "../lib/model";

// @ts-ignore import.meta.glob is Vite's, and only the test runner reads this file
const steps = import.meta.glob("../lib/workflow/steps/*.ts", { eager: true }) as Record<string, Record<string, any>>;

function openObjects(schema: any, path = "$"): string[] {
  if (!schema || typeof schema !== "object") return [];
  const here = schema.type === "object" && schema.additionalProperties !== false ? [path] : [];
  return [...here, ...Object.entries(schema).flatMap(([k, v]) => openObjects(v, `${path}.${k}`))];
}

describe("workflow step schemas", () => {
  const adapters = Object.entries(steps).flatMap(([file, mod]) =>
    Object.values(mod).filter((x) => x?.paramsSchema).map((x) => [file, x.paramsSchema] as const));
  it("finds the adapters", () => expect(adapters.length).toBeGreaterThan(8));
  // The API rejects a structured-output schema with an open object at any depth.
  it.each(adapters)("%s closes every object", (_file, schema) => expect(openObjects(schema)).toEqual([]));
});

describe("assertUsable", () => {
  it("passes a finished reply", () => expect(() => assertUsable({ stop_reason: "end_turn" }, "no")).not.toThrow());
  it.each(["refusal", "max_tokens", "schema_enforcement_failed"])("throws on %s", (stop_reason) =>
    expect(() => assertUsable({ stop_reason }, "refused")).toThrow());
});
