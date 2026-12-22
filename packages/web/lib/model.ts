// The one place the app's Claude model is named. EE_VISION_MODEL, EE_SUMMARY_MODEL and
// EE_PLANNER_MODEL override it per job.
//
// Moving to a newer model: change this line and read the model's migration guide first, because
// request settings that worked on the last one can be a 400 on the next.
export const DEFAULT_MODEL = "claude-opus-5-6";

// Thinking is always on for this model and counts toward max_tokens, so a limit sized for the
// answer alone cuts replies off with no error. This leaves room for both, and stays under the
// SDK's ceiling for requests that don't stream.
export const MAX_TOKENS = 16000;

/** Throws when a reply can't be used: refused, cut off, or (Opus 5.6) not matching its schema. */
export function assertUsable(res: { stop_reason?: string | null }, refusal: string): void {
  if (res.stop_reason === "refusal") throw new Error(refusal);
  if (res.stop_reason === "schema_enforcement_failed") throw new Error("the model's output didn't match the expected format, try again");
  if (res.stop_reason === "max_tokens") throw new Error("the model ran out of room before finishing, try again with less text");
}
