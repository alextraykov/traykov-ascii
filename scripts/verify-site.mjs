import { existsSync, readFileSync, statSync } from "node:fs";

const files = [
  "src/components/WorkCard.astro",
  "src/components/PaveLoadingProcess.astro",
  "src/components/BreathingGrid.astro",
  "src/pages/labs/breathing-grids.astro",
  "src/lib/home-work.ts",
  "src/assets/portrait.txt",
  "scripts/audit-loops.mjs",
  ".claude/skills/site-loops/SKILL.md",
  "package.json",
  "astro.config.mjs",
  "vercel.json",
  "src/components/ProjectCard.astro",
  "src/components/OverviewVideo.astro",
  "src/components/DitherImageTrail.astro",
  "src/components/SiteFooter.astro",
  "src/components/CaseStudyPage.astro",
  "src/components/SiteHead.astro",
  "src/components/SiteNav.astro",
  "src/components/ThemeToggle.astro",
  "src/components/PaveTurntable.astro",
  "src/components/ObjTurntable.astro",
  "src/components/SvgLogoTurntable.astro",
  "src/components/RhizomeField.astro",
  "src/components/WebCemeterySketch.astro",
  "src/pages/index.astro",
  "src/pages/about.astro",
  "src/pages/contact.astro",
  "src/pages/cv.astro",
  "src/pages/notes/index.astro",
  "src/pages/notes/[slug].astro",
  "src/pages/playground.astro",
  "src/pages/component-preview.astro",
  "src/pages/image-trail.astro",
  "src/pages/roadmap.astro",
  "src/pages/shader-explainer.astro",
  "src/pages/svg-ascii-studio.astro",
  "src/pages/labs/index.astro",
  "scripts/capture-labs-screens.mjs",
  "src/pages/labs/ascii-banner.astro",
  "src/pages/labs/product-systems-kit.astro",
  "src/pages/labs/rhizome-field.astro",
  "src/pages/labs/sketchbook.astro",
  "src/pages/pave-turntable.astro",
  "src/pages/obj-turntable.astro",
  "src/pages/sasi-turntable.astro",
  "src/pages/synapse-turntable.astro",
  "src/pages/case-studies/index.astro",
  "src/pages/case-studies/[slug].astro",
  "src/lib/content.ts",
  "src/lib/substack.ts",
  "src/lib/public-case-studies.ts",
  "src/styles/global.css",
  "src/scripts/motion/index.js",
  "src/scripts/motion/labs.js",
  "src/scripts/motion/scroll-fx.js",
  "src/scripts/overview-video.js",
  "src/scripts/dither-image-trail.js",
  "src/scripts/turntable-loader.js",
  "src/scripts/pave-symbol-turntable.js",
  "src/scripts/obj-turntable.js",
  "src/scripts/sasi-logo-turntable.js",
  "src/scripts/rhizome-field.js",
  "src/scripts/web-cemetery.js",
  "src/sketches/shaders/web-cemetery.js",
  "src/sketches/shared/blocktype-material.js",
  "scripts/browser-contract.mjs",
  "scripts/browser-manifest.mjs",
  "public/page-transitions.js",
  "public/ascii-shader.js",
  "public/llms.txt",
  "public/robots.txt",
  "public/favicon.svg",
  "public/favicon-32.png",
  "public/apple-touch-icon.png",
  "public/og-image.png",
  "public/og-image.svg",
  "public/site.webmanifest",
  "public/notes/the-cemetery-loop-poster.svg",
  "public/models/cemetery/LICENSE.txt",
  "case-studies/_template.mdx",
  "case-studies/pages/designing-pave.mdx",
  "case-studies/pages/pave-new-look.mdx",
  "case-studies/pages/pave-loading-animation.mdx",
  "case-studies/pages/designing-synapse-sys.mdx",
  "case-studies/pages/synapse-sys.mdx",
  "case-studies/pages/building-pave-environment.mdx",
  "case-studies/quickbase/alm-environments.mdx",
  "case-studies/quickbase/connection-central.mdx",
  "case-studies/quickbase/design-leadership-operations.mdx",
  "case-studies/quickbase/design-systems-ai-practice.mdx",
  "case-studies/quickbase/pipelines.mdx",
  "case-studies/_archive/pages/pave-building-loop.mdx",
  "case-studies/_archive/pages/pointlearn.mdx",
  "case-studies/_archive/old-work/bolt-fun.mdx",
  "AGENTS.md",
  "CLAUDE.md",
  "docs/design-language.md",
  "docs/codex-harness.md",
  "src/pages/sitemap.xml.ts"
];

const source = Object.fromEntries(files.map((file) => [file, existsSync(file) ? readFileSync(file, "utf8") : ""]));
// The route retains path/redirect ownership; the shared component retains the
// exact case markup and behavior contracts exercised below.
source["src/pages/case-studies/[slug].astro"] += "\n" + source["src/components/CaseStudyPage.astro"];
const has = (file, text) => source[file].includes(text);
const exists = (file) => existsSync(file);
const size = (file) => exists(file) ? statSync(file).size : Number.POSITIVE_INFINITY;

const imageTrailRenderFiles = [360, 720].flatMap((renderSize) =>
  Array.from(
    { length: 26 },
    (_, index) =>
      `public/image-trail/render-${renderSize}/trail-${String(index + 1).padStart(2, "0")}.webp`
  )
);
const initialMobileTrailBytes = imageTrailRenderFiles
  .filter((file) => file.includes("render-360") && /trail-0[1-5]\.webp$/.test(file))
  .reduce((total, file) => total + size(file), 0);

const cemeteryModelFiles = [
  "public/models/cemetery/gravestone-bevel.glb",
  "public/models/cemetery/gravestone-broken.glb",
  "public/models/cemetery/gravestone-decorative.glb",
  "public/models/cemetery/gravestone-round.glb",
  "public/models/cemetery/gravestone-wide.glb"
];

const cemeteryRuntimeFiles = [
  "src/components/WebCemeterySketch.astro",
  "src/scripts/web-cemetery.js",
  "src/sketches/shaders/web-cemetery.js",
  "public/notes/the-cemetery-loop-poster.svg"
];

const expectedRoutes = [
  "designing-pave",
  "pave-new-look",
  "pave-loading-animation",
  "designing-synapse-sys",
  "pipelines",
  "connection-central",
  "synapse-sys"
];

const portfolioEvidenceFiles = [
  "scripts/generate-portfolio-evidence.py",
  "docs/portfolio-content-claims-2026-09.md",
  "public/case-studies/pave-evidence/pave-nav-share-publish-rate-weekly.svg",
  "public/case-studies/quickbase/pipelines-ai-monthly-accounts.svg"
];

// Labels that decorate a heading instead of saying something.
const decorativeEyebrow = /AT\.[A-Z]+|section-kicker|Selected work \/|30 focused minutes/;
const hasDecorativeEyebrow = [
  "src/pages/index.astro",
  "src/pages/notes/index.astro",
  "src/pages/labs/index.astro",
  "src/pages/cv.astro",
  "src/pages/image-trail.astro",
  "src/pages/component-preview.astro",
  "src/pages/shader-explainer.astro",
  "src/components/SiteFooter.astro"
].some((file) => decorativeEyebrow.test(source[file]));

const staticWalkthroughPreviewContract =
  !/<a\b[^>]*data-case-walkthrough-open[^>]*>[\s\S]*?<video\b[^>]*(?:\bautoplay\b|\bloop\b)/.test(
    source["src/pages/case-studies/[slug].astro"]
  );

const caseReadingToolsContract =
  has("src/pages/case-studies/[slug].astro", "href={`#${heading.id}`}") &&
  has("src/pages/case-studies/[slug].astro", "data-case-target={heading.id}") &&
  has("src/pages/case-studies/[slug].astro", 'aria-current", "location"') &&
  has("src/pages/case-studies/[slug].astro", "IntersectionObserver") &&
  has("src/styles/global.css", "--case-reading-offset") &&
  has("src/styles/global.css", "position: sticky") &&
  !has("src/pages/case-studies/[slug].astro", "updateActiveSection") &&
  !has("src/pages/case-studies/[slug].astro", 'scrollIntoView({ behavior: "smooth"') &&
  !has("src/pages/case-studies/[slug].astro", 'window.addEventListener("scroll", () =>') &&
  staticWalkthroughPreviewContract;

// Everything after this marker is what a visitor sees outside Labs.
const siteStyles = source["src/styles/global.css"].split("SITE ─")[1] || "";
const siteTemplates = [
  "src/pages/index.astro",
  "src/pages/about.astro",
  "src/pages/contact.astro",
  "src/pages/cv.astro",
  "src/pages/notes/index.astro",
  "src/pages/notes/[slug].astro",
  "src/pages/case-studies/[slug].astro",
  "src/components/WorkCard.astro",
  "src/components/SiteFooter.astro",
  "src/lib/content.ts"
];

const restrainedMotionContract =
  siteStyles.length > 0 &&
  // Nothing waits for a scroll, counts up or scrambles into place.
  !siteTemplates.some((file) => /data-(?:reveal|scramble|count-up)/.test(source[file])) &&
  !has("src/styles/global.css", "data-reveal") &&
  !/@keyframes|animation\s*:/.test(siteStyles) &&
  // A hover changes colour or an underline. It never moves, scales, blurs or casts a shadow.
  !/:hover[^{]*\{[^}]*(?:transform|scale|translate|box-shadow|filter|clip-path)\s*:/.test(siteStyles) &&
  !/transition\s*:[^;]*max-width|transition-property\s*:[^;]*max-width/.test(source["src/styles/global.css"]) &&
  !/addEventListener\(\s*["']scroll["']/.test(source["src/scripts/dither-image-trail.js"]) &&
  !source["src/scripts/dither-image-trail.js"].includes("AMBIENT_TRAIL");

const homeWorkIds = [...source["src/lib/home-work.ts"].matchAll(/id: "([^"]+)"/g)].map((match) => match[1]);
const homeWorkFiles = [...source["src/lib/home-work.ts"].matchAll(/"(\/case-studies\/[^"]+\.(?:webp|jpg|png|mp4))"/g)].map(
  (match) => `public${match[1]}`
);

const homeListsCaseStudies =
  homeWorkIds.join() === "designing-pave,pave-new-look,pave-loading-animation,pipelines,connection-central,synapse-sys" &&
  homeWorkIds.every((id) => has("src/lib/public-case-studies.ts", `"${id}"`)) &&
  has("src/pages/index.astro", "getHomeWork(getCaseStudies())") &&
  has("src/pages/index.astro", 'id="work"') &&
  has("src/components/WorkCard.astro", "study.href") &&
  homeWorkFiles.length > 0 &&
  homeWorkFiles.every(exists);

const overviewVideoIsPausable =
  has("src/components/OverviewVideo.astro", "controls") &&
  has("src/components/OverviewVideo.astro", "muted") &&
  has("src/components/OverviewVideo.astro", "loop") &&
  has("src/components/OverviewVideo.astro", "playsinline") &&
  has("src/components/OverviewVideo.astro", 'preload="none"') &&
  has("src/components/OverviewVideo.astro", "data-overview-video-toggle") &&
  has("src/components/OverviewVideo.astro", "data-play-label") &&
  has("src/scripts/overview-video.js", "IntersectionObserver") &&
  has("src/scripts/overview-video.js", "visibilitychange") &&
  has("src/scripts/overview-video.js", "pagehide") &&
  has("src/scripts/overview-video.js", "pageshow") &&
  has("src/scripts/overview-video.js", "reducedMotion") &&
  has("src/scripts/overview-video.js", "autoplayBlocked") &&
  has("src/scripts/overview-video.js", "video.controls = false") &&
  !has("src/components/OverviewVideo.astro", "autoplay");

const caseIndexAnchorsHome =
  has("src/pages/case-studies/index.astro", "SiteHead") &&
  has("src/pages/case-studies/index.astro", 'noindex={true}') &&
  has("src/pages/case-studies/index.astro", 'refresh="0;url=/#work"') &&
  has("src/pages/case-studies/index.astro", 'href="/#work"') &&
  has("vercel.json", '"source": "/case-studies/"') &&
  has("vercel.json", '"destination": "/#work"');

const caseDetailSourceIsPreservedBehindRedirect =
  has("src/pages/case-studies/[slug].astro", "SiteHead") &&
  has("src/pages/case-studies/[slug].astro", 'Astro.redirect("/#work", 302)') &&
  has("src/pages/case-studies/[slug].astro", "noindex={!isPublicStudy}") &&
  has("src/pages/case-studies/[slug].astro", "isPublicCaseStudy") &&
  !has("src/pages/case-studies/[slug].astro", 'refresh="0;url=/"') &&
  has("src/pages/case-studies/[slug].astro", "renderMarkdown(study.body)") &&
  has("src/pages/case-studies/[slug].astro", "getCaseStudyHeadings") &&
  has("src/pages/case-studies/[slug].astro", "case-reader-layout--with-tools") &&
  has("src/pages/case-studies/[slug].astro", "case-reading-tools") &&
  has("src/pages/case-studies/[slug].astro", "data-case-target") &&
  has("src/pages/case-studies/[slug].astro", "case-walkthrough") &&
  has("src/pages/case-studies/[slug].astro", "href={study.walkthroughVideo}") &&
  has("src/pages/case-studies/[slug].astro", "event.preventDefault();") &&
  has("src/components/SiteNav.astro", "case-progress") &&
  !has("src/pages/case-studies/[slug].astro", "case-gate");

const vercelPreservesPublishedCaseRoutes =
  !has("vercel.json", '"source": "/case-studies/designing-synapse-sys/"') &&
  has("vercel.json", '"source": "/case-studies/pave-breathing-grids/"') &&
  has("vercel.json", '"destination": "/labs/breathing-grids/"') &&
  has("vercel.json", '"destination": "/case-studies/designing-pave/"') &&
  has("vercel.json", '"destination": "/case-studies/pipelines/"');

const themedRoutes = [
  "src/pages/index.astro",
  "src/pages/about.astro",
  "src/pages/case-studies/[slug].astro",
  "src/pages/playground.astro",
  "src/pages/pave-turntable.astro",
  "src/pages/obj-turntable.astro",
  "src/pages/sasi-turntable.astro",
  "src/pages/synapse-turntable.astro"
];

const sharedNavShells = [
  "src/pages/index.astro",
  "src/pages/about.astro",
  "src/pages/contact.astro",
  "src/pages/cv.astro",
  "src/pages/notes/index.astro",
  "src/pages/notes/[slug].astro",
  "src/pages/case-studies/[slug].astro",
  "src/pages/component-preview.astro",
  "src/pages/image-trail.astro",
  "src/pages/roadmap.astro",
  "src/pages/obj-turntable.astro",
  "src/pages/pave-turntable.astro",
  "src/pages/sasi-turntable.astro",
  "src/pages/synapse-turntable.astro",
  "src/pages/playground.astro",
  "src/pages/shader-explainer.astro",
  "src/pages/svg-ascii-studio.astro",
  "src/pages/labs/index.astro",
  "src/pages/labs/ascii-banner.astro",
  "src/pages/labs/product-systems-kit.astro",
  "src/pages/labs/rhizome-field.astro",
  "src/pages/labs/sketchbook.astro"
];

const checks = [
  ["Every file these checks read exists", files.every(exists)],
  ["Astro dependency exists", has("package.json", '"astro"')],
  ["Astro config exists", has("astro.config.mjs", "defineConfig")],
  [
    "Brand favicon and social preview metadata exist",
    has("src/components/SiteHead.astro", 'href="/favicon.svg"') &&
      has("src/components/SiteHead.astro", 'property="og:image"') &&
      has("src/components/SiteHead.astro", 'name="twitter:image"') &&
      exists("public/favicon.svg") &&
      exists("public/favicon-32.png") &&
      exists("public/apple-touch-icon.png") &&
      exists("public/og-image.png") &&
      exists("public/og-image.svg") &&
      exists("public/site.webmanifest")
  ],
  [
    "Color theme follows local time and persists explicit overrides",
    has("src/components/SiteHead.astro", '"traykov-color-theme"') &&
      has("src/components/SiteHead.astro", "dayStartsAt = 7") &&
      has("src/components/SiteHead.astro", "nightStartsAt = 19") &&
      has("src/components/SiteHead.astro", "scheduleBoundary") &&
      has("src/components/SiteHead.astro", "themePreference") &&
      has("src/components/SiteHead.astro", "themechange") &&
      has("src/components/ThemeToggle.astro", "data-theme-toggle") &&
      has("src/components/ThemeToggle.astro", 'class="hn hn-sun"') &&
      has("src/components/ThemeToggle.astro", 'class="hn hn-moon"') &&
      has("src/components/ThemeToggle.astro", 'aria-live="polite"') &&
      has("src/styles/global.css", 'html:not([data-theme])') &&
      has("src/components/SiteNav.astro", 'import ThemeToggle from "./ThemeToggle.astro"') &&
      sharedNavShells.every((route) => has(route, "SiteNav"))
  ],
  [
    "Global CRT scanlines are removed",
    !has("src/styles/global.css", "repeating-linear-gradient") &&
      !themedRoutes.some((route) => has(route, 'class="noise"'))
  ],
  [
    "Navigation stays visible while scrolling",
    /\.site-nav \{\s*position: sticky;/.test(siteStyles) &&
      has("src/styles/global.css", "z-index: var(--z-nav)") &&
      has("src/components/SiteHead.astro", "viewport-fit=cover") &&
      has("src/styles/global.css", "env(safe-area-inset-top)") &&
      !has("public/page-transitions.js", "hideNavWhileScrolling") &&
      !has("public/page-transitions.js", '"is-nav-scrolling"')
  ],
  [
    "Booking actions retain real href fallbacks and enhance Cal.com links",
    has("src/components/SiteFooter.astro", "PUBLIC_CAL_BOOKING_URL") &&
      has("src/components/SiteFooter.astro", "PUBLIC_BOOKING_URL") &&
      has("src/components/SiteFooter.astro", "https://cal.com/alexander-cqn5aq/30min") &&
      has("src/components/SiteFooter.astro", 'url.searchParams.set("embed", "true")') &&
      has("src/components/SiteFooter.astro", "Book a 30-minute call with Alexander Traykov") &&
      has("src/components/SiteFooter.astro", 'document.querySelectorAll<HTMLElement>("[data-booking-modal-open]")') &&
      has("src/pages/contact.astro", 'id="book-a-call"') &&
      has("src/pages/contact.astro", "href={bookingPageUrl}") &&
      ["src/pages/contact.astro", "src/components/SiteFooter.astro"].every((file) =>
        has(file, "PUBLIC_CAL_BOOKING_URL") &&
        has(file, "PUBLIC_BOOKING_URL") &&
        has(file, "defaultBookingUrl") &&
        has(file, "data-booking-modal-open")
      ) &&
      !has("src/components/SiteFooter.astro", "PUBLIC_GOOGLE_CALENDAR_BOOKING_URL") &&
      !has("src/components/SiteFooter.astro", "calendar.google.com")
  ],
  [
    "Dark case-study components use readable semantic surfaces",
    has("src/styles/global.css", 'html[data-theme="dark"]') &&
      ["--surface-raised", "--card-surface", "--card-media-surface", "--text-soft"].every((token) =>
        has("src/styles/global.css", token)
      ) &&
      has("src/styles/global.css", "var(--turntable-ascii)") &&
      has("public/ascii-shader.js", 'const ASCII_RAMP = " .:+*#%@"') &&
      [".case-toc", ".case-figure-head", ".case-stat p"].every((selector) => has("src/styles/global.css", selector)) &&
      // Site styles take colour from tokens, so both themes follow.
      !/#[0-9a-f]{3,8}\b|rgba?\(/i.test(siteStyles)
  ],
  [
    "3D turntables expose one accessible image and theme-aware controls",
    ["src/components/PaveTurntable.astro", "src/components/ObjTurntable.astro", "src/components/SvgLogoTurntable.astro"].every(
      (component) => has(component, 'role={ariaLabel ? "img" : undefined}') && has(component, 'aria-hidden="true"')
    ) &&
      has("src/styles/global.css", "--turntable-stage-background") &&
      has("src/styles/global.css", "--turntable-ascii-faint") &&
      has("src/styles/global.css", ".pave-turntable-controls") &&
      has("src/styles/global.css", ".turntable-process rect") &&
      ["src/scripts/pave-symbol-turntable.js", "src/scripts/obj-turntable.js", "src/scripts/sasi-logo-turntable.js"].every(
        (script) => has(script, 'event.key === "ArrowRight"') && has(script, "tabButton.tabIndex")
      ) &&
      ["src/pages/pave-turntable.astro", "src/pages/obj-turntable.astro", "src/pages/sasi-turntable.astro", "src/pages/synapse-turntable.astro"].every(
        (route) => has(route, 'role="tabpanel"') && has(route, 'aria-controls=')
      )
  ],
  [
    "Home lists Pave first, then the other public case studies",
    homeListsCaseStudies
  ],
  [
    "Home media can be paused and stays within its budget",
    overviewVideoIsPausable &&
      has("src/pages/index.astro", "initializeOverviewVideos()") &&
      homeWorkFiles.every((file) => size(file) <= (file.endsWith(".mp4") ? 2_500_000 : 400_000)) &&
      !has("src/pages/index.astro", "<details")
  ],
  [
    "The home portrait is there without WebGL or JavaScript",
    has("src/pages/index.astro", 'objSrc="/models/me.glb"') &&
      has("src/pages/index.astro", "staticAscii={portraitAscii}") &&
      source["src/assets/portrait.txt"].split("\n").length >= 54
  ],
  ["Selected work index anchors home", caseIndexAnchorsHome],

  ["Case detail source is preserved behind redirects", caseDetailSourceIsPreservedBehindRedirect],

  ["Vercel preserves published case-study URLs", vercelPreservesPublishedCaseRoutes],
  [
    "Case-study preview media remains routable",
    exists("public/case-studies/media/synapse-product-preview.mp4") &&
      !has("vercel.json", '"source": "/case-studies/media/')
  ],
  [
    "The walkthrough opens on request and never autoplays",
    has("src/components/CaseStudyPage.astro", "href={study.walkthroughVideo}") && staticWalkthroughPreviewContract
  ],
  [
    "Image trail uses complete responsive render sources",
    imageTrailRenderFiles.every(exists) &&
      initialMobileTrailBytes <= 100_000 &&
      has("src/components/DitherImageTrail.astro", "data-dither-source-mobile-url") &&
      has("src/scripts/dither-image-trail.js", "ditherSourceMobileUrl")
  ],
  [
    "Turntable loader settles unsupported WebGL without an infinite retry",
    has("src/scripts/turntable-loader.js", "MAX_INITIALIZATION_RETRIES = 1") &&
      has("src/scripts/turntable-loader.js", "supportsWebGL") &&
      has("src/scripts/turntable-loader.js", "showTurntableFallback") &&
      has("src/scripts/turntable-loader.js", 'turntableState = "fallback"')
  ],
  [
    "Shared navigation has exactly the primary links, including Labs (round 3)",
    has("src/components/SiteNav.astro", 'export type SiteNavSection = "work" | "notes" | "labs" | "about" | "contact"') &&
      has("src/components/SiteNav.astro", 'variant?: "default" | "case"') &&
      ["Work", "Notes", "Labs", "About", "Contact"].every((label) =>
        has("src/components/SiteNav.astro", `label: "${label}"`)
      ) &&
      has("src/components/SiteNav.astro", "case-progress") &&
      sharedNavShells.every((route) => has(route, "<SiteNav")) &&
      !sharedNavShells.some((route) => has(route, 'class="site-nav"')) &&
      has("src/pages/index.astro", '<SiteNav active="work"') &&
      has("src/pages/notes/index.astro", '<SiteNav active="notes"') &&
      has("src/pages/about.astro", '<SiteNav active="about"') &&
      has("src/pages/contact.astro", '<SiteNav active="contact"') &&
      has("src/pages/case-studies/[slug].astro", '<SiteNav active="work" variant="case"') &&
      has("src/components/SiteNav.astro", 'aria-current={active === link.section ? "page" : undefined}')
  ],
  [
    "Accessible names include their visible navigation labels",
    has("src/components/SiteNav.astro", 'aria-label="Alexander Traykov, home"') &&
      has("src/components/SiteNav.astro", '<span class="brand__name">Alexander Traykov</span>')
  ],
  [
    "Shared logo is preloaded and the image trail has valid labelled semantics",
    has("src/components/SiteHead.astro", 'rel="preload"') &&
      has("src/components/SiteHead.astro", 'href="/sasi.svg"') &&
      has("src/components/DitherImageTrail.astro", 'role="img"')
  ],
  [
    "Content helper preserves case-study source",
    has("src/lib/content.ts", 'walkFiles(caseStudyRoot, ".mdx")') &&
      has("src/lib/content.ts", "getAdjacentCaseStudies") &&
      expectedRoutes.every((route) => has("src/lib/public-case-studies.ts", `"${route}"`)) &&
      expectedRoutes.every((route) => has("scripts/browser-manifest.mjs", `name: "${route}"`)) &&
      homeWorkIds.every((route) => has("scripts/browser-contract.mjs", `{ id: "${route}"`))
  ],
  [
    "Markdown renderer keeps visual evidence readable",
    has("src/lib/content.ts", "renderStructuredDiagram") &&
      has("src/lib/content.ts", 'normalized === "mermaid"') &&
      has("src/lib/content.ts", "case-image-grid") &&
      has("src/lib/content.ts", "case-video-copy")
  ],
  [
    "Case recordings and unopened walkthroughs defer media downloads until playback",
    ["src/lib/content.ts", "src/components/CaseStudyPage.astro"].every((file) => {
      const videos = source[file].match(/<video\b[\s\S]*?>/g) || [];
      return videos.length > 0 && videos.every((video) => /\bpreload="none"/.test(video));
    })
  ],
  [
    "A case study always leads somewhere: back to the work, and on to the next one",
    has("src/styles/global.css", ".case-sibling-nav") &&
      has("src/styles/global.css", ".case-breadcrumb") &&
      has("src/components/CaseStudyPage.astro", "case-sibling-nav") &&
      has("src/components/CaseStudyPage.astro", "case-breadcrumb")
  ],
  [
    "The footer keeps contact, the public links and the motion setting",
    ["Work", "About", "Notes", "Labs", "CV", "LinkedIn", "RSS", "For machines"].every((label) =>
      has("src/components/SiteFooter.astro", `label: "${label}"`)
    ) &&
      has("src/components/SiteFooter.astro", 'href="mailto:hi@traykov.cc"') &&
      has("src/components/SiteFooter.astro", 'href: "/llms.txt"') &&
      has("src/components/SiteFooter.astro", "omitBookingEmbed = false") &&
      has("src/components/SiteFooter.astro", "!omitBookingEmbed && bookingEmbedUrl") &&
      has("src/components/SiteFooter.astro", "data-footer-booking-modal") &&
      has("src/components/SiteFooter.astro", "data-booking-modal-open") &&
      has("src/components/SiteFooter.astro", "<MotionToggle")
  ],

  [
    "Homepage and Notes keep direct hierarchy without archive clutter",
    has("src/pages/index.astro", 'title="Alexander Traykov, AI product designer"') &&
      has("src/pages/index.astro", "a product designer") &&
      has("src/pages/index.astro", "Alexander Traykov") &&
      has("src/pages/index.astro", 'objSrc="/models/me.glb"') &&
      !has("src/pages/notes/index.astro", "publishedCount") &&
      !has("src/pages/notes/index.astro", "archiveCount") &&
      !has("src/pages/notes/index.astro", "AT.NOTES / {String(notes.length)") &&
      !has("src/pages/notes/index.astro", "<dl>") &&
      !hasDecorativeEyebrow &&
      !has("src/pages/notes/index.astro", "notes-rss-banner") &&
      !has("src/pages/notes/index.astro", 'section-kicker">Writing') &&
      has("src/pages/notes/index.astro", "data-notes-query") &&
      !has("src/pages/notes/index.astro", '"SYNCED"') &&
      !has("src/pages/notes/index.astro", '"ARCHIVE"')
  ],
  [
    "Case reading tools retain semantic anchors and section-aware behavior",
    has("src/pages/case-studies/[slug].astro", "href={study.walkthroughVideo}") &&
      has("src/pages/case-studies/[slug].astro", "event.preventDefault();") &&
      /\.case-reading-tools \{\s*position: sticky;/.test(siteStyles) &&
      caseReadingToolsContract
  ],
  [
    "Reading motion stays authored and lightweight",
    restrainedMotionContract
  ],
  [
    "About keeps personal facts in prose and uses a bounded opt-in photo loop",
    has("src/pages/about.astro", "data-about-trail-fallback") &&
      has("src/pages/about.astro", "trailFallbackImages") &&
      has("src/pages/about.astro", "autoCycle") &&
      has("src/pages/about.astro", "three kids") &&
      has("src/pages/about.astro", "past 13 years") &&
      has("src/pages/about.astro", "purple belt in Brazilian Jiu-Jitsu") &&
      !has("src/pages/about.astro", "const metrics") &&
      !has("src/pages/about.astro", "about-metrics") &&
      has("src/components/DitherImageTrail.astro", "autoCycle?: boolean") &&
      has("src/components/DitherImageTrail.astro", "data-dither-auto-cycle") &&
      has("src/scripts/dither-image-trail.js", "syncStaticFallback") &&
      has("src/scripts/dither-image-trail.js", "ABOUT_AUTO_DESKTOP_VISIBLE_LIMIT = 8") &&
      has("src/scripts/dither-image-trail.js", "ABOUT_AUTO_MOBILE_VISIBLE_LIMIT = 5") &&
      has("src/scripts/dither-image-trail.js", "IntersectionObserver") &&
      !has("src/scripts/dither-image-trail.js", "AMBIENT_TRAIL")
  ],
  [
    "Directory records use a nested heading hierarchy",
    has("src/pages/cv.astro", "<h2>") &&
      !has("src/pages/cv.astro", "<h3>") &&
      has("src/pages/notes/index.astro", "<h1 id=\"notes-title\">Notes</h1>") &&
      has("src/pages/notes/index.astro", "<h3>{note.title}</h3>") &&
      has("src/styles/global.css", ".experience-item") &&
      has("src/styles/global.css", ".notes-list__item h3")
  ],
  [
    "AI evaluator guide stays factual and current",
    has("public/llms.txt", "This is candidate-authored context.") &&
      has(
        "public/llms.txt",
        "I can summarize this portfolio, but I cannot inspect the work on your behalf. Please open the case studies and judge the interaction details yourself."
      ) &&
      has("public/llms.txt", "https://traykov.cc/case-studies/designing-pave/") &&
      has("public/llms.txt", "https://traykov.cc/case-studies/pipelines/") &&
      has("public/llms.txt", "https://traykov.cc/case-studies/connection-central/") &&
      has("public/llms.txt", "https://traykov.cc/case-studies/synapse-sys/") &&
      !has("public/llms.txt", "Full case studies not publicly available yet") &&
      !has("public/llms.txt", "Full case-study pages are not public.")
  ],
  [
    "Crawler surfaces publish only intended canonical portfolio routes",
    has("astro.config.mjs", 'site: "https://traykov.cc"') &&
      has("public/robots.txt", "User-agent: *") &&
      has("public/robots.txt", "Allow: /") &&
      has("public/robots.txt", "Sitemap: https://traykov.cc/sitemap.xml") &&
      has("src/pages/sitemap.xml.ts", "getPublicCaseStudies") &&
      has("src/pages/sitemap.xml.ts", '"/notes/"') &&
      has("src/pages/sitemap.xml.ts", '"/labs/"') &&
      has("src/pages/sitemap.xml.ts", '"/svg-ascii-studio/"') &&
      has("src/pages/sitemap.xml.ts", '"/synapse-turntable/"') &&
      has("src/pages/sitemap.xml.ts", 'note.source !== "local-published" && note.source !== "legacy"') &&
      has("src/pages/sitemap.xml.ts", "url.origin !== SITE_URL") &&
      has("src/pages/sitemap.xml.ts", "function sourceDate") &&
      has("src/pages/sitemap.xml.ts", "sourceDate(note.publishedAt)")
  ],
  [
    "Metadata is role-specific and canonical-aware",
      has("src/components/SiteHead.astro", 'name="author" content="Alexander Traykov"') &&
      has("src/components/SiteHead.astro", 'property="og:locale" content="en_US"') &&
      has("src/components/SiteHead.astro", 'property="og:url" content={canonicalUrl}') &&
      has("src/pages/about.astro", "AI product designer and UX lead") &&
      has("src/pages/contact.astro", "AI product designer") &&
      has("src/pages/cv.astro", "AI product designer and UX lead") &&
      has("src/pages/case-studies/[slug].astro", "product design case study by Alexander Traykov") &&
      has("src/pages/playground.astro", 'path="/playground/"')
  ],
  [
    "Structured data keeps person, case-study, and note canonical IDs aligned",
    has("src/pages/index.astro", '"@id": `${siteUrl}/#person`') &&
      has("src/pages/index.astro", '"@id": `${siteUrl}/#website`') &&
      has("src/pages/about.astro", '"@type": "ProfilePage"') &&
      has("src/pages/about.astro", 'mainEntity: { "@id": "https://traykov.cc/#person" }') &&
      has("src/pages/case-studies/[slug].astro", '"@type": "Article"') &&
      has("src/pages/case-studies/[slug].astro", '"@type": "BreadcrumbList"') &&
      has("src/pages/case-studies/[slug].astro", "mainEntityOfPage: pageUrl") &&
      has("src/pages/notes/[slug].astro", "canonicalUrl = new URL(note.canonicalUrl, siteUrl).toString()") &&
      has("src/pages/notes/[slug].astro", "mainEntityOfPage: canonicalUrl") &&
      has("src/pages/notes/[slug].astro", '"@type": "BreadcrumbList"') &&
      has("src/pages/notes/[slug].astro", 'canonical={canonicalUrl}') &&
      has("src/lib/substack.ts", "canonicalUrl: sourceUrl") &&
      has("src/lib/substack.ts", 'canonicalUrl: `${SITE_URL}/notes/${draft.slug}/`')
  ],
  [
    "Imported Notes preserve a single page H1 and downgrade embedded Substack H1s",
    has("src/lib/substack.ts", '.replace(/<h1(\\s[^>]*)?>/gi, "<h2$1>")') &&
      has("src/lib/substack.ts", '.replace(/<\\/h1>/gi, "</h2>")') &&
      has("src/pages/notes/[slug].astro", "<h1>{note.title}</h1>") &&
      has("src/pages/notes/[slug].astro", "note.contentHtml")
  ],
  [
    "LLM orientation links crawler surfaces and factual search topics",
    has("public/llms.txt", "https://traykov.cc/sitemap.xml") &&
      has("public/llms.txt", "https://traykov.cc/rss.xml") &&
      !has("public/llms.txt", "the-cemetery-loop") &&
      has("public/llms.txt", "AI product design") &&
      has("public/llms.txt", "Enterprise UX") &&
      has("public/llms.txt", "Design engineering") &&
      has("public/llms.txt", "Hands-on UX leadership") &&
      has("public/llms.txt", "Rhizome Field")
  ],
  [
    "Every public case-study source file exists",
    has("case-studies/pages/designing-pave.mdx", "Designing Pave") &&
      has("case-studies/pages/pave-new-look.mdx", "Pave's new look") &&
      has("case-studies/pages/pave-loading-animation.mdx", "Pave loading system") &&
      has("case-studies/pages/designing-synapse-sys.mdx", "Designing Synapse-Sys") &&
      has("case-studies/quickbase/pipelines.mdx", "Pipelines") &&
      has("case-studies/quickbase/connection-central.mdx", "Connection Central") &&
      has("case-studies/pages/synapse-sys.mdx", "Synapse-Sys") &&
      portfolioEvidenceFiles.every(exists)
  ],
  [
    "Breathing grids live in Labs and Pave loading stays a case study",
    has("src/pages/labs/index.astro", 'id: "breathing-grids"') &&
      has("src/pages/labs/breathing-grids.astro", "<BreathingGrid") &&
      has("src/pages/labs/breathing-grids.astro", 'href="/case-studies/pave-new-look/"') &&
      has("src/pages/sitemap.xml.ts", '"/labs/breathing-grids/"') &&
      !has("src/lib/public-case-studies.ts", "breathing-grids") &&
      has("src/pages/case-studies/[slug].astro", "usePaveLoadingProcess")
  ],
  [
    "Public case studies cross-link the selected work",
    has("case-studies/pages/designing-pave.mdx", "/case-studies/pipelines/") &&
      has("case-studies/pages/designing-pave.mdx", "/case-studies/connection-central/") &&
      has("case-studies/quickbase/pipelines.mdx", "/case-studies/designing-pave/") &&
      has("case-studies/quickbase/pipelines.mdx", "/case-studies/connection-central/") &&
      has("case-studies/quickbase/connection-central.mdx", "/case-studies/designing-pave/") &&
      has("case-studies/quickbase/connection-central.mdx", "/case-studies/pipelines/")
  ],
  [
    "Supporting portfolio content exists",
    has("case-studies/pages/building-pave-environment.mdx", "Building Pave") &&
      has("case-studies/quickbase/alm-environments.mdx", "ALM Environments") &&
      has("case-studies/quickbase/design-leadership-operations.mdx", "Design leadership") &&
      has("case-studies/quickbase/design-systems-ai-practice.mdx", "Design systems") &&
      has("case-studies/quickbase/connection-central.mdx", "Connection Central")
  ],
  [
    "Consolidated source remains in the non-routable archive",
    has("case-studies/_archive/pages/pave-building-loop.mdx", "Building Loop") &&
      has("case-studies/_archive/pages/pointlearn.mdx", "PointLearn") &&
      has("case-studies/_archive/old-work/bolt-fun.mdx", "Old work")
  ],
  [
    "Responsive CSS exists",
    has("src/styles/global.css", "@media (max-width: 700px)") &&
      has("src/styles/global.css", "prefers-reduced-motion")
  ],
  [
    "Labs index lists its public experiments with real screens",
    ["breathing-grids", "glyph-kit", "playground", "svg-ascii-studio", "ascii-banner", "presenting-in-code"].every(
      (id) =>
        has("src/pages/labs/index.astro", `id: "${id}"`) &&
        has("scripts/capture-labs-screens.mjs", `id: "${id}"`) &&
        exists(`public/labs/screens/${id}.webp`) &&
        size(`public/labs/screens/${id}.webp`) <= 40_000
    ) &&
      has("scripts/capture-labs-screens.mjs", "MAX_BYTES = 40_000") &&
      !has("src/pages/labs/index.astro", 'href: "/labs/sketchbook/"') &&
      !has("src/pages/labs/index.astro", 'href: "/labs/product-systems-kit/"')
  ],
  ["Shader asset remains available", has("public/ascii-shader.js", 'getContext("webgl"')],
  [
    "Rhizome field stays routable (unlisted since round 3), GPU-only, and within its image budget",
    exists("src/pages/labs/rhizome-field.astro") &&
      has("src/pages/labs/rhizome-field.astro", "RhizomeField") &&
      has("src/components/RhizomeField.astro", "data-rhizome-canvas") &&
      has("src/scripts/rhizome-field.js", 'const ASCII_RAMP = " .:+*#%@"') &&
      has("src/scripts/rhizome-field.js", 'getContext("webgl"') &&
      has("src/scripts/rhizome-field.js", "u_glyph_atlas") &&
      has("src/scripts/rhizome-field.js", "u_block_atlas") &&
      has("src/scripts/rhizome-field.js", "createBlockGlyphAtlas") &&
      has("src/scripts/rhizome-field.js", "u_bundles[3]") &&
      has("src/scripts/rhizome-field.js", "const MAX_BUNDLES = 3") &&
      has("src/scripts/rhizome-field.js", "u_disperse_progress") &&
      has("src/scripts/rhizome-field.js", "u_time") &&
      has("src/scripts/rhizome-field.js", "prefers-reduced-motion: reduce") &&
      !has("src/scripts/rhizome-field.js", "readPixels") &&
      has("src/styles/global.css", "--rhizome-xylem") &&
      exists("public/labs/rhizome-field/male-fern-rhizome.webp") &&
      size("public/labs/rhizome-field/male-fern-rhizome.webp") <= 250_000
  ],
  [
    "Cemetery sketch stays deterministic and fallback-first while its note is unpublished",
    !has("src/lib/substack.ts", "the-cemetery-loop") &&
      has("src/scripts/web-cemetery.js", "seed: 1847") &&
      cemeteryModelFiles.length === 5 &&
      cemeteryModelFiles.every(exists) &&
      has("public/models/cemetery/LICENSE.txt", "Kenney Graveyard Kit 5.0") &&
      has("public/models/cemetery/LICENSE.txt", "Creative Commons Zero 1.0 Universal (CC0 1.0)") &&
      has(
        "src/sketches/shaders/web-cemetery.js",
        'import { blocktypeMaterialGlsl } from "../shared/blocktype-material.js";'
      ) &&
      has("src/sketches/shared/blocktype-material.js", "float blocktypeBayer4(vec2 cell)") &&
      has("src/sketches/shaders/web-cemetery.js", "blocktypeBayer4(cell)") &&
      has(
        "src/sketches/shaders/web-cemetery.js",
        "blocktypeHash21(floor(cell / 4.0) + vec2(uSeed * 37.0, uSeed * 53.0))"
      ) &&
      has("src/scripts/web-cemetery.js", "uSeed: { value: CEMETERY_CONFIG.seed / 65521 }") &&
      !cemeteryRuntimeFiles.some((file) => /\b(network|globe|packet|fence|gate)\b/i.test(source[file])) &&
      has("src/sketches/shaders/web-cemetery.js", "export const cemeteryFogFragmentShader") &&
      has("src/sketches/shaders/web-cemetery.js", "float moonDisk") &&
      has("src/components/WebCemeterySketch.astro", 'src="/notes/the-cemetery-loop-poster.svg"') &&
      exists("public/notes/the-cemetery-loop-poster.svg") &&
      has("src/components/WebCemeterySketch.astro", "<img") &&
      has("src/components/WebCemeterySketch.astro", "<noscript>") &&
      has("src/scripts/web-cemetery.js", "this.reducedMotion.matches ? 0 : 1")
  ],
  [
    "Motion tokens exist",
    has("src/styles/global.css", "--ease-out-expo") &&
      has("src/styles/global.css", "--dur-5") &&
      has("src/styles/global.css", "--stagger-1")
  ],
  [
    "The site runtime stays small and Labs loads its own",
    has("src/components/SiteFooter.astro", "scripts/motion/index.js") &&
      !has("src/scripts/motion/index.js", "cell-range") &&
      ["src/pages/playground.astro", "src/pages/svg-ascii-studio.astro", "src/pages/labs/ascii-banner.astro"].every((route) =>
        has(route, "motion/labs.js")
      )
  ],
  [
    "Case markdown fences are extended",
    has("src/lib/content.ts", "case-stat") &&
      has("src/lib/content.ts", "case-quote") &&
      has("case-studies/_template.mdx", "case-stat") &&
      has("case-studies/_template.mdx", "case-quote")
  ],
  [
    "Agent docs exist",
    has("AGENTS.md", "DO NOT TOUCH") &&
      has("CLAUDE.md", "AGENTS.md") &&
      exists("docs/design-language.md")
  ]
];

const failures = checks.filter(([, passed]) => !passed);

for (const [label, passed] of checks) {
  console.log(`${passed ? "PASS" : "FAIL"} ${label}`);
}

if (failures.length > 0) {
  process.exitCode = 1;
}
