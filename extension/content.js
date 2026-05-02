function cssPath(element) {
  if (element.id) return `#${CSS.escape(element.id)}`;
  const parts = [];
  let node = element;
  while (node && node.nodeType === Node.ELEMENT_NODE && parts.length < 5) {
    const name = node.nodeName.toLowerCase();
    const parent = node.parentElement;
    if (!parent) {
      parts.unshift(name);
      break;
    }
    const siblings = [...parent.children].filter((child) => child.nodeName === node.nodeName);
    const index = siblings.indexOf(node) + 1;
    parts.unshift(siblings.length > 1 ? `${name}:nth-of-type(${index})` : name);
    node = parent;
  }
  return parts.join(" > ");
}

function accessibleName(element) {
  return element.getAttribute("aria-label") || element.innerText?.trim() || element.getAttribute("placeholder") || element.getAttribute("name") || "";
}

function roleFor(element) {
  return element.getAttribute("role") || element.tagName.toLowerCase();
}

async function appendStep(step) {
  const state = await chrome.storage.local.get(["recording", "recordingEnabled"]);
  if (!state.recordingEnabled) return;
  const recording = state.recording || [];
  recording.push({
    id: `step-${recording.length + 1}`,
    url: location.href,
    ...step
  });
  await chrome.storage.local.set({ recording });
}

document.addEventListener(
  "click",
  (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    appendStep({
      type: "click",
      selector: cssPath(target),
      role: roleFor(target),
      name: accessibleName(target)
    });
  },
  true
);

document.addEventListener(
  "change",
  (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement)) return;
    appendStep({
      type: target instanceof HTMLSelectElement ? "select" : "fill",
      selector: cssPath(target),
      role: roleFor(target),
      name: accessibleName(target),
      value: target.value
    });
  },
  true
);
