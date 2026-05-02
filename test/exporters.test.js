import test from "node:test";
import assert from "node:assert/strict";
import { normalizeRecording } from "../src/recording.js";
import { toPlaywright, toSkillMarkdown } from "../src/exporters.js";

test("normalizes array recordings", () => {
  const recording = normalizeRecording([{ url: "https://example.com" }, { selector: "#email", value: "a@example.com" }]);
  assert.equal(recording.steps.length, 2);
  assert.equal(recording.steps[1].type, "fill");
});

test("exports playwright script with semantic locators", () => {
  const recording = normalizeRecording({
    name: "Login",
    startUrl: "https://example.com/login",
    steps: [{ type: "click", role: "button", name: "Sign in" }]
  });
  const script = toPlaywright(recording);
  assert.match(script, /getByRole/);
  assert.match(script, /Sign in/);
});

test("exports skill markdown", () => {
  const recording = normalizeRecording({
    name: "Submit form",
    startUrl: "https://example.com",
    steps: [{ type: "assertText", value: "Done" }]
  });
  const markdown = toSkillMarkdown(recording);
  assert.match(markdown, /# Submit form/);
  assert.match(markdown, /Confirm the page shows/);
});
