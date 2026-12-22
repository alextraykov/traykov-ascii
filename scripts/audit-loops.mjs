// The numbers behind the audit loops in .claude/skills/site-loops/SKILL.md.
// Run against a build: npm run build && npm run audit:loops
// It prints one row per page and exits 1 when a budget is broken. Pass a path to keep the JSON:
// npm run audit:loops -- audit-artifacts/loops.json
import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";

const baseUrl = process.env.BASE_URL || "http://127.0.0.1:4326";
const outFile = process.argv[2];

const ROUTES = [
  { path: "/", kind: "home" },
  { path: "/about/", kind: "page" },
  { path: "/labs/", kind: "labs" },
  { path: "/labs/breathing-grids/", kind: "labs" },
  { path: "/notes/", kind: "page" },
  { path: "/contact/", kind: "page" },
  { path: "/cv/", kind: "page" },
  { path: "/case-studies/designing-pave/", kind: "case" },
  { path: "/case-studies/pave-new-look/", kind: "case" },
  { path: "/case-studies/pave-loading-animation/", kind: "case" },
  { path: "/case-studies/pipelines/", kind: "case" },
  { path: "/case-studies/connection-central/", kind: "case" },
  { path: "/case-studies/designing-synapse-sys/", kind: "case" },
  { path: "/case-studies/synapse-sys/", kind: "case" }
];

// Reached from the study it belongs to, not from home.
const SUPPORTING = ["/case-studies/designing-synapse-sys/"];

// What each loop allows. Change a budget here only on purpose, never to make a run pass.
const BUDGETS = {
  // Loop 1, structure
  homeFirstWorkScreens: 1, // the first case study starts inside the first screen
  homeScreens: 5, // the whole home page, in desktop screens
  // Loop 2, motion
  hiddenUntilScroll: 0, // nothing waits for a scroll to appear
  moving: 2, // looping or autoplaying things on one page: the portrait and one recording
  loudHover: 0, // hovers outside Labs that change more than colour or an underline
  // Loop 3, writing
  homeWords: 250,
  caseWords: 2300,
  // Loop 4, coherence
  pixelHeadings: 0, // pixel type stays in Labs
  fonts: 2, // Geist Sans, plus one more where a page shows code or glyphs
  // Loop 5, breaking it
  overflow: 0, // pixels of sideways scroll at 320 and 390
  smallTargets: 0, // standalone controls under 44 px on a phone
  noScriptWords: 0.9 // share of the page's words that is there without JavaScript
};

const PHRASES = [
  /\bfocused minutes\b/i,
  /\bno pitch, no pressure\b/i,
  /\bbroader than GA\b/i,
  /\b(?:generic|fabricated|mock) (?:sample |product )?data\b/i,
  /\bevidence limit\b/i,
  /\bcoming soon\b/i,
  /\bclose to the work\b/i,
  /\bat its core\b/i,
  /\bseamless(?:ly)?\b/i,
  /\bunlock(?:s|ing)?\b/i,
  /\bcraft(?:ed|ing)? (?:delightful|beautiful)\b/i
];

// The words a reader or a screen reader meets. Glyph drawings are aria-hidden and do not count.
const readText = () => {
  const main = document.querySelector("main");
  const parts = [];
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const element = walker.currentNode.parentElement;
    if (element.closest('[aria-hidden="true"], script, style, noscript, template, svg')) continue;
    if (element.checkVisibility()) parts.push(walker.currentNode.textContent);
  }
  return parts.join(" ").replace(/\s+/g, " ").trim();
};

async function measure(page, route) {
  await page.goto(new URL(route.path, baseUrl).toString(), { waitUntil: "load" });
  await page.waitForTimeout(700);
  const hiddenUntilScroll = await page.evaluate(
    () =>
      [...document.querySelectorAll("main *")].filter((element) => {
        const box = element.getBoundingClientRect();
        if (box.top < innerHeight || box.height < 8 || box.width < 8) return false;
        return getComputedStyle(element).opacity === "0" && (element.innerText?.trim() || element.querySelector("img, video"));
      }).length
  );

  const text = await page.evaluate(readText);
  return page.evaluate(
    ({ phrases, hiddenUntilScroll, text }) => {
      const visible = (element) => {
        const box = element.getBoundingClientRect();
        return box.width > 1 && box.height > 1 && getComputedStyle(element).visibility !== "hidden";
      };

      // Every :hover rule that would fire on something this page actually contains.
      const hover = new Map();
      const walk = (rules) => {
        for (const rule of rules) {
          if (rule instanceof CSSMediaRule && !matchMedia(rule.conditionText).matches) continue;
          if (rule.cssRules?.length && !(rule instanceof CSSStyleRule)) walk(rule.cssRules);
          if (!(rule instanceof CSSStyleRule) || !rule.selectorText.includes(":hover")) continue;
          const base = rule.selectorText
            .replace(/::(?:before|after|marker|placeholder|-webkit-[\w-]+)/g, "")
            .replace(/:hover|:focus-visible|:focus-within|:active/g, ":not(#audit-none)");
          let hit = false;
          try {
            hit = [...document.querySelectorAll(base)].some(visible);
          } catch {
            hit = false;
          }
          if (hit) {
            // A background shorthand that only sets a colour lists every longhand, so keep the ones with a value.
            hover.set(rule.selectorText, [...rule.style].filter((name) => !/^(initial|none|0% 0%|0%|auto|repeat|scroll|padding-box|border-box)?$/.test(rule.style.getPropertyValue(name)) || !name.startsWith("background-")));
          }
        }
      };
      for (const sheet of document.styleSheets) {
        try {
          walk(sheet.cssRules);
        } catch {
          // Cross-origin sheets are not ours to count.
        }
      }
      // Colour and underline are quiet. Anything else moves, resizes or redraws something.
      const loud = new Set();
      hover.forEach((properties, selector) => {
        if (properties.some((name) => !/^(color|background-color|border(-\w+)?-color|text-decoration.*|text-underline-.*|outline.*|cursor|fill|stroke|--focus.*)$/.test(name))) loud.add(selector);
      });

      const endless = document
        .getAnimations()
        .filter((animation) => animation.effect?.getComputedTiming().iterations === Infinity).length;
      const autoplay = [...document.querySelectorAll("main video")].filter(
        (video) => video.autoplay || video.matches("[data-overview-video-media], [data-case-video-autoplay], [data-motion-media]")
      ).length;
      const embeds = document.querySelectorAll("main iframe:not([data-manual])").length;
      // A field made of several canvases is one thing.
      const canvases = new Set(
        [...document.querySelectorAll("main canvas")].filter(visible).map((canvas) => canvas.closest("[data-dither-trail]") || canvas.closest("[role=img], figure, section, [aria-hidden=true]") || canvas)
      ).size;

      const headings = [...document.querySelectorAll("main :is(h1, h2, h3)")].filter(visible);
      const pixelHeadings = headings.filter((heading) => /departure/i.test(getComputedStyle(heading).fontFamily.split(",")[0])).length;
      const families = [
        ...new Set(
          [...document.querySelectorAll("body *")]
            .filter((element) => [...element.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim()) && visible(element))
            .map((element) => getComputedStyle(element).fontFamily.split(",")[0].replaceAll('"', ""))
        )
      ];

      const caseLinks = [...document.querySelectorAll('main a[href^="/case-studies/"]')].filter(visible);
      const firstWork = caseLinks.length
        ? Math.min(...caseLinks.map((link) => (link.closest("article, li") || link).getBoundingClientRect().top + scrollY)) / innerHeight
        : null;

      return {
        screens: +(document.documentElement.scrollHeight / innerHeight).toFixed(1),
        words: text ? text.split(" ").length : 0,
        hoverRules: hover.size,
        loudHover: [...loud],
        hiddenUntilScroll,
        moving: endless + autoplay + embeds + canvases,
        pixelHeadings,
        families,
        firstWork: firstWork === null ? null : +firstWork.toFixed(2),
        cases: [...new Set(caseLinks.map((link) => new URL(link.href).pathname))],
        phrases: phrases.filter((source) => new RegExp(source, "i").test(text))
      };
    },
    { phrases: PHRASES.map((pattern) => pattern.source), hiddenUntilScroll, text }
  );
}

// Phone widths, then the same page without JavaScript.
async function breakIt(phone, plain, route) {
  await phone.setViewportSize({ width: 390, height: 844 });
  await phone.goto(new URL(route.path, baseUrl).toString(), { waitUntil: "load" });
  await phone.waitForTimeout(400);
  const spill = () => phone.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const at390 = await spill();
  const smallTargets = await phone.evaluate(() =>
    [...document.querySelectorAll("a, button, summary, input:not([type=hidden], [type=range])")]
      .filter((element) => {
        const box = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        if (box.width < 2 || box.height < 2 || style.visibility === "hidden") return false;
        // Links inside a sentence, and links whose ::after covers the card, are exempt.
        if (element.closest("p, dd, blockquote, figcaption") || getComputedStyle(element, "::after").position === "absolute") return false;
        if (style.display === "inline" && element.parentElement?.innerText.trim() !== element.innerText.trim()) return false;
        return box.height < 43.5;
      })
      .map((element) => (element.getAttribute("aria-label") || element.textContent || element.id).trim().slice(0, 40))
  );
  await phone.setViewportSize({ width: 320, height: 700 });
  await phone.waitForTimeout(150);
  const overflow = Math.max(at390, await spill());
  await plain.goto(new URL(route.path, baseUrl).toString(), { waitUntil: "load" });
  const plainWords = (await plain.evaluate(readText)).split(" ").filter(Boolean).length;
  return { overflow, smallTargets, plainWords };
}

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const phoneContext = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
const plainContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
await context.addInitScript(() => localStorage.setItem("traykov-color-theme", "light"));
const results = await Promise.all(
  ROUTES.map(async (route) => {
    const [page, phone, plain] = await Promise.all([context, phoneContext, plainContext].map((each) => each.newPage()));
    const [measured, broken] = await Promise.all([measure(page, route), breakIt(phone, plain, route)]);
    await Promise.all([page, phone, plain].map((each) => each.close()));
    return { ...route, ...measured, ...broken };
  })
);
await browser.close();

const failures = [];
const fail = (loop, route, message) => failures.push(`[${loop}] ${route} ${message}`);
const home = results.find((result) => result.kind === "home");
if (home.firstWork === null || home.firstWork >= BUDGETS.homeFirstWorkScreens) fail("structure", "/", `first case study starts ${home.firstWork} screens down`);
if (home.screens > BUDGETS.homeScreens) fail("structure", "/", `${home.screens} screens long, budget ${BUDGETS.homeScreens}`);
if (home.words > BUDGETS.homeWords) fail("writing", "/", `${home.words} words, budget ${BUDGETS.homeWords}`);
for (const route of results.filter((result) => result.kind === "case")) {
  if (!home.cases.includes(route.path) && !SUPPORTING.includes(route.path)) fail("structure", route.path, "is not one click from home");
  if (route.words > BUDGETS.caseWords) fail("writing", route.path, `${route.words} words, budget ${BUDGETS.caseWords}`);
}
for (const result of results) {
  const lab = result.kind === "labs";
  if (result.hiddenUntilScroll > BUDGETS.hiddenUntilScroll) fail("motion", result.path, `${result.hiddenUntilScroll} elements wait for a scroll`);
  if (result.kind !== "case" && result.moving > BUDGETS.moving) fail("motion", result.path, `${result.moving} things move on their own`);
  if (!lab && result.loudHover.length > BUDGETS.loudHover) fail("motion", result.path, `hover does more than colour: ${result.loudHover.slice(0, 3).join(" | ")}`);
  if (!lab && result.pixelHeadings > BUDGETS.pixelHeadings) fail("coherence", result.path, `${result.pixelHeadings} pixel headings`);
  if (!lab && result.families.length > BUDGETS.fonts) fail("coherence", result.path, `${result.families.length} typefaces: ${result.families.join(", ")}`);
  if (result.phrases.length) fail("writing", result.path, `stock phrases: ${result.phrases.join(" ")}`);
  if (result.overflow > BUDGETS.overflow) fail("break", result.path, `scrolls ${result.overflow}px sideways on a phone`);
  if (result.smallTargets.length > BUDGETS.smallTargets) fail("break", result.path, `small targets: ${result.smallTargets.slice(0, 5).join(" | ")}`);
  if (result.words && result.plainWords / result.words < BUDGETS.noScriptWords) fail("break", result.path, `${result.plainWords} of ${result.words} words without JavaScript`);
}

console.table(
  results.map(({ path, screens, words, hoverRules, loudHover, hiddenUntilScroll, moving, pixelHeadings, families, overflow, smallTargets }) => ({
    path, screens, words, hoverRules, loudHover: loudHover.length, hidden: hiddenUntilScroll, moving, pixelHeadings, fonts: families.length, overflow, small: smallTargets.length
  }))
);
console.log(failures.length ? `\n${failures.length} budget breaks\n${failures.join("\n")}` : "\nEvery loop is inside its budget.");
if (outFile) {
  mkdirSync(new URL(".", `file://${process.cwd()}/${outFile}`).pathname, { recursive: true });
  writeFileSync(outFile, `${JSON.stringify({ results, failures }, null, 2)}\n`);
}
if (failures.length) process.exitCode = 1;
