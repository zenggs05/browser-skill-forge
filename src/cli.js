import fs from "node:fs";
import path from "node:path";
import { normalizeRecording } from "./recording.js";
import { toBrowserUsePlan, toPlaywright, toSkillMarkdown } from "./exporters.js";

const HELP = `Browser Skill Forge

Usage:
  skill-forge export --recording recording.json --target playwright|skill|browser-use [--out file]

Examples:
  skill-forge export --recording examples/login-recording.json --target skill
  skill-forge export --recording examples/login-recording.json --target playwright --out flow.spec.js
`;

export async function run(argv) {
  const [command, ...rest] = argv;
  if (!command || command === "--help" || command === "-h") {
    console.log(HELP);
    return;
  }
  if (command !== "export") {
    throw new Error(`Unknown command "${command}".\n\n${HELP}`);
  }

  const flags = parseFlags(rest);
  if (!flags.recording) {
    throw new Error(`Missing --recording.\n\n${HELP}`);
  }
  const target = flags.target || "skill";
  const raw = JSON.parse(fs.readFileSync(path.resolve(flags.recording), "utf8"));
  const recording = normalizeRecording(raw);
  const output = renderTarget(recording, target);

  if (flags.out) {
    fs.mkdirSync(path.dirname(path.resolve(flags.out)), { recursive: true });
    fs.writeFileSync(flags.out, output);
  } else {
    console.log(output);
  }
}

function renderTarget(recording, target) {
  if (target === "playwright") return toPlaywright(recording);
  if (target === "skill") return toSkillMarkdown(recording);
  if (target === "browser-use") return JSON.stringify(toBrowserUsePlan(recording), null, 2);
  throw new Error(`Unsupported target "${target}". Use playwright, skill, or browser-use.`);
}

function parseFlags(args) {
  const flags = {};
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (!arg.startsWith("--")) continue;
    const key = arg.slice(2).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
    flags[key] = args[index + 1];
    index += 1;
  }
  return flags;
}
