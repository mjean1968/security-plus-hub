// Runs first. Refuse to be shown inside another site's frame (clickjacking), then register the
// offline service worker.
if (window.top !== window.self) {
  document.documentElement.style.display = "none";
  try { window.top.location = window.self.location.href; } catch { /* cross-origin frame: stay hidden */ }
}
if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
