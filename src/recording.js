export function normalizeRecording(raw) {
  const recording = Array.isArray(raw)
    ? { name: "Recorded browser flow", startUrl: raw[0]?.url || "about:blank", steps: raw }
    : raw;

  const steps = (recording.steps || []).map((step, index) => normalizeStep(step, index));
  return {
    name: recording.name || "Recorded browser flow",
    description: recording.description || "",
    startUrl: recording.startUrl || steps.find((step) => step.url)?.url || "about:blank",
    steps
  };
}

function normalizeStep(step, index) {
  const type = step.type || inferType(step);
  return {
    id: step.id || `step-${index + 1}`,
    type,
    label: step.label || defaultLabel(type, step),
    selector: step.selector || step.css || null,
    role: step.role || null,
    name: step.name || step.accessibleName || null,
    value: step.value ?? step.text ?? "",
    url: step.url || null,
    timeoutMs: step.timeoutMs || 10000,
    note: step.note || ""
  };
}

function inferType(step) {
  if (step.url) return "goto";
  if (Object.prototype.hasOwnProperty.call(step, "value") || Object.prototype.hasOwnProperty.call(step, "text")) return "fill";
  return "click";
}

function defaultLabel(type, step) {
  if (type === "goto") return `Open ${step.url || "page"}`;
  if (type === "fill") return `Fill ${step.name || step.selector || "field"}`;
  if (type === "assertText") return `Assert text ${step.value || step.text}`;
  return `Click ${step.name || step.selector || "element"}`;
}
