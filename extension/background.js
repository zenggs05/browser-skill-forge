chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ recording: [], recordingEnabled: false });
});
