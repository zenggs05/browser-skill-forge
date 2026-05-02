const toggle = document.querySelector("#toggle");
const clear = document.querySelector("#clear");
const copy = document.querySelector("#copy");
const output = document.querySelector("#output");

async function refresh() {
  const state = await chrome.storage.local.get(["recording", "recordingEnabled"]);
  toggle.textContent = state.recordingEnabled ? "Stop recording" : "Start recording";
  output.value = JSON.stringify(
    {
      name: "Recorded browser flow",
      startUrl: state.recording?.[0]?.url || "",
      steps: state.recording || []
    },
    null,
    2
  );
}

toggle.addEventListener("click", async () => {
  const state = await chrome.storage.local.get(["recordingEnabled"]);
  await chrome.storage.local.set({ recordingEnabled: !state.recordingEnabled });
  refresh();
});

clear.addEventListener("click", async () => {
  await chrome.storage.local.set({ recording: [] });
  refresh();
});

copy.addEventListener("click", async () => {
  await navigator.clipboard.writeText(output.value);
});

refresh();
