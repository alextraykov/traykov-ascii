// What moves on every page: case-study recordings that play while they are in view, the reading
// line on case pages, and the arrows on rows wider than the screen. Labs tools add their own
// controls through labs.js.
import { isMotionActive, onMotionChange } from "./lifecycle.js";
import { initHScroll } from "./hscroll.js";
import "./scroll-fx.js";

export { loader } from "./loader.js";

const caseVideos = new Set();
let caseVideoObserver;

function syncCaseVideo(media) {
  if (!(media instanceof HTMLMediaElement)) return;
  const canPlay =
    isMotionActive() &&
    !document.hidden &&
    document.documentElement.dataset.pageTransitionActive !== "true" &&
    !media.closest('[data-active="false"]') &&
    media.dataset.caseVideoVisible === "true";

  if (!canPlay) {
    media.pause();
    return;
  }

  if (media.ended) media.currentTime = 0;
  media.play().catch(() => {});
}

function initCaseVideos() {
  caseVideoObserver =
    caseVideoObserver ||
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const visible = entry.intersectionRatio >= 0.6 ? "true" : "false";
          if (entry.target.dataset.caseVideoVisible === visible) return;
          entry.target.dataset.caseVideoVisible = visible;
          syncCaseVideo(entry.target);
        });
      },
      { threshold: [0, 0.6, 1] }
    );

  document.querySelectorAll("[data-case-video-autoplay]").forEach((media) => {
    if (caseVideos.has(media)) return;
    caseVideos.add(media);
    caseVideoObserver.observe(media);
  });
}

const syncMotionState = () => caseVideos.forEach(syncCaseVideo);

function initializeMotion() {
  initHScroll();
  initCaseVideos();
}

onMotionChange(syncMotionState);
window.addEventListener("pagehide", (event) => {
  if (event.persisted) return;
  caseVideoObserver?.disconnect();
});
window.addEventListener("pageshow", (event) => {
  if (event.persisted) syncMotionState();
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeMotion, { once: true });
} else {
  initializeMotion();
}
