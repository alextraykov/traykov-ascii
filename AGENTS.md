# Agent Instructions

## 1. What This Is

This is Alexander Traykov's Astro portfolio. The product work is presented quietly, in Geist Sans on paper with hairlines. The glyph language (ASCII, dither, cells, Departure Mono) belongs to the person and to Labs. Vanilla CSS/JS and Three.js turntables. Do not add dependencies unless the user explicitly asks. The unified design system lives in `src/styles/global.css`; keep it one file.

## 2. Commands And Done

- `npm run verify` must pass.
- `npm run build` must pass cleanly.
- `npm run audit:loops` must stay inside its budgets. The loops themselves are in `.claude/skills/site-loops/SKILL.md`.
- A change is done only when these commands pass and the relevant route has been checked in a browser.

## 3. Repo Map

- `src/pages/` contains the Astro routes.
- `src/components/` contains shared Astro components.
- `src/lib/content.ts` parses frontmatter and renders the custom MDX dialect.
- `src/lib/home-work.ts` is the list of work on the homepage; `src/lib/public-case-studies.ts` is the reading order behind Previous and Next. Keep the two in the same order.
- `src/scripts/motion/index.js` is the small site runtime: scroll progress, wide rows and in-view case videos. `src/scripts/motion/labs.js` loads the glyph interactions (`cells.js`, `tick.js`, `press.js`, markers, segmented controls) on Labs and tool pages only.
- `src/styles/global.css` owns tokens, Labs styles, and then the site layer after the `SITE ─` marker. New site styles go in that last part.
- `case-studies/` contains routable MDX case studies and authoring templates.

## 4. Hard Design Rules

- Use tokens from `:root`; do not hardcode colors, easings, durations, z-indexes, shadows, or spacing in new CSS.
- Corners are square: `--radius-0`. Pills are the only exception.
- Do not ship browser-default dropdown chrome in portfolio UI. Prefer visible buttons or tabs for short sets of choices. When a select is genuinely needed, use the shared styled control with an explicit chevron, reserved end padding, and a clear gap between the label, chevron, and right border; verify the longest label on desktop and mobile. Never let the arrow sit against the edge.
- Case-study demos must feel like part of the portfolio: present the relevant product interaction directly, use a clearly named full-screen preview, and omit prototype/debug menus, reference-link inventories, and redundant status copy from the reader's experience. Preserve the supplied source's actual visual and behavioral decisions.
- Canonical breakpoints are 1180, 900, 820, 700, and 640.

Outside Labs:

- The work is the loudest thing on the page. No glyphs, cells, dither or pixel type around it.
- Headings, labels and body are Geist Sans, sized with `--type-*`. Labels are sentence case and name something; no codes, numbering or slashes.
- Structure comes from space and hairlines, not from cards, badges or fills.
- One thing may move on its own per page. Recordings have a pause button.
- Nothing waits for a scroll to appear, counts up, scrambles or tilts.
- A hover changes colour or an underline, in at most `--dur-1`, inside `@media (hover: hover)`. It never moves, scales, blurs or casts a shadow. `scripts/verify-site.mjs` checks this.
- One button style, `.button`. Everything else that leads somewhere is a word that underlines.

In Labs and on tool pages:

- Canonical ASCII ramp is `" .:+*#%@"`.
- Motion is stepped inside a mark and curved across many (`cells.js`, `tick.js`). No blur, slide or spring on text.
- Density scale (dithered cells, `data-level` 0–8): 8 solid = current, selected or done; 5 = in progress; 3 = supporting; 1 = texture only, never behind text; 0 = not yet.
- Three button roles, set with `data-ascii-action`: `primary` (one per view), `secondary` and `text`. The `LABS ACTIONS` part of `global.css` owns them, and `LABS TOOL KIT` owns labels, sliders, buttons and the select. 36px targets are allowed only there.
- Departure Mono (`--font-pixel`) only at `--type-px-*` sizes (multiples of 11px) and weight 400; Geist Mono for character grids such as diagrams and loaders.

Everywhere:

- Labs index cards use real screens from `scripts/capture-labs-screens.mjs` (`npm run build` first). Re-run it after changing a tool's look; each WebP stays at or under 40 KB.
- `skills/glyph-kit/` is a copy of the Glyph kit, and `public/labs/glyph-kit/` holds the three example pages the Labs page links to. Refresh both with `npm run sync:glyph-kit` from a sibling glyph-kit checkout; don't edit them by hand.
- Visible copy uses plain words a designer would write; no machine language (commands, paths, error codes) in UI labels.
- Reduced motion is a hard contract: readable at rest, no parallax, no forced motion.
- Prefer transform and opacity. Avoid layout-driving animation.
- A case study's identity comes from its images and recordings. Do not theme the page around it.

## 5. Motion Quickref

- Site pages have no reveal system. Content is in the HTML and visible from the first paint.
- `--scroll-progress` drives the thin reading line on case studies. It is the only scroll-linked style.
- `OverviewVideo.astro` with `overview-video.js` plays a recording while it is on screen and pauses it when it is not, when the tab is hidden, or when motion is off.
- The home portrait is `ObjTurntable` with `src/assets/portrait.txt` as its static version, so it is there before WebGL and without it.
- Labs cells: `<i class="cell" data-level="0–8">` (CSS-only; masks come from `--dither-1…7`). Use `cells.js` to animate levels, `fillLayer` for the press, and `onTick(element, fn)` from `tick.js` for anything that keeps moving. All of them stop when motion is inactive.

## 6. Content Authoring

Frontmatter should include `title`, `summary`, `group`, `category`, `status`, `tags`, `readTime`, and `order` when route order matters. `slugOverrides` in `src/lib/content.ts` is the source for legacy route names.

### Case-study voice

- Write in Alexander's operator voice: technical, opinionated, self-mocking, and grounded in what actually broke. The 2019–2021 essay voice may add vulnerability and visual texture; the more generic 2024 guide voice must not set the sentence-level style.
- Factual truth outranks a satisfying story. Do not invent incidents, motives, quotes, user reactions, metrics, research findings, or embarrassing admissions. If the available material does not support a claim, qualify it, name the gap, or remove it.
- Enter through a concrete incident, decision, or admission when the evidence supports one. Do not open already knowing the lesson or with a generic product-design thesis.
- Make Alexander part of the problem. Show the attractive first belief, the moment reality complicated it, the initial wrong or incomplete explanation, and the concrete detail that changed the interpretation. Do not mechanically force every beat when the record does not contain it.
- Use product mechanics as evidence: exact UI behavior, awkward handoffs, broken states, implementation constraints, research language, scope cuts, and artifacts. Tool or stack names belong only when they explain a product consequence.
- Stay fair to engineers, users, stakeholders, and inherited systems. Criticism should follow self-implication and explain what the supposed antagonist was protecting or responding to.
- Mix developed, clause-heavy paragraphs with blunt interruptions. Use fragments, parenthetical corrections, rough syntax, slang, or profanity only when the story earns them. Do not manufacture quirks or put every sentence on its own line.
- Prefer honest uncertainty over portfolio theatre. Distinguish shipped behavior, prototypes, assumptions, and unmeasured outcomes. Use `case-stat` only for real, attributable signals.
- End with what remains limited, unresolved, irritating, or unproven. Do not turn the ending into a universal lesson, quote-card maxim, or engagement question.
- Rewrite when three or more are true: the opening already knows the conclusion; a tidy reversal arrives before a specific incident; adjacent paragraphs are artificially isolated; the wording is suspiciously symmetrical; Alexander is wiser than everyone from line one; the details could fit any company; the ending is too quotable; or there is no admission that costs Alexander a little pride.
- Keep frontmatter summaries plain and factual. Avoid `unlock`, `drive alignment`, `enable transformation`, `foster innovation`, `at its core`, `the real lesson`, `the key takeaway`, and `this is where leadership begins` unless quoting source material critically.

Custom fences:

````md
```mermaid
flowchart LR
  A[Short label] --> B[Short label]
```

```case-video-copy
title: Demo
file: public/case-studies/media/demo.mp4
Caption body.
```

```case-image-grid
title: Gallery
columns: 2
public/path.png | Label | Caption
```

```case-stat title: Evidence
42% | adoption lift | Use real measured signals only.
```

```case-quote
attribution: Product principle
role: Launch review
Quote body.
```
```case-compare
title: Before and after
fit: contain
Before | /path.webp | Caption | Before
After | /path.mp4 | Caption | Live | /poster.jpg
```

```case-live
title: Prototype
src: /case-studies/study/live/demo.html?present=1
height: 560
fallback: /path.webp
tag: Concept
Caption body.
```

```case-gallery
title: States
dir: /case-studies/study/pages/
themes: light, dark
stem-desk | Label
```
````

`case-compare` renders a switch between rows (images, or mp4 with an optional poster); without JS every panel stays visible. `case-live` lazy-loads an iframe near the viewport and unloads it far away. `case-live-switcher` (rows `value | label | tag`, `base:` URL) swaps one query value. `case-gallery` swaps `<stem>-<theme>.webp`. Tags `Live`, `Concept`, `Before` and `Rejected` render in parentheses after the caption title; keep concept work labelled. Never embed a demo that is listed in `private-work-source/manifest.json`; the build's leak check will fail.

Renderer limits: this is a line-based custom renderer. Do not rely on nested lists, tables, or arbitrary HTML passthrough.

## 7. DO NOT TOUCH

- Do not change `content.ts` parse, slug, or heading contracts unless the task is explicitly about the renderer.
- Do not rewrite turntable scripts for unrelated work.
- Do not alter `public/ascii-shader.js` behavior casually.
- Do not change `public/page-transitions.js` timings casually.
- Preserve strings asserted by `scripts/verify-site.mjs`.

## 8. Verification Checklist

- `npm run verify`
- `npm run build`
- `npm run check:browser`
- `npm run audit:loops`
- Check `/`, `/case-studies/designing-pave/`, `/case-studies/pave-new-look/`, `/case-studies/synapse-sys/`, `/about/` and `/labs/`.
- For motion work, test reduced motion and no-JS visibility.

## 9. Agent Harness Execution Protocol

- Preserve or snapshot a dirty worktree before implementation; never stash, reset, or overwrite user changes automatically.
- Keep Sol High as the primary orchestrator. Give one Luna Max or Terra Max implementer an exact five-part contract and never run parallel writers.
- Use Luna for clear, bounded work. Use Terra for shared CSS/motion, routing/renderer, WebGL, contact/security, cross-cutting browser work, or a failed Luna task.
- Inspect the worker's actual diff and rerun verification. `npm run check` is the full deterministic handoff gate; audits are advisory.
- Close the implementer before the fresh Sol High `portfolio_reviewer`. Record status before and after review because runtime permissions can broaden requested read-only access.
- Codex findings are advisory. A human owns merge decisions; do not use automatic model fixes or merges.

## Code Review Rules

### Renderer and slug compatibility

- Flag changes that break line-based headings, custom fences, frontmatter parsing, canonical slugs, or legacy route compatibility.
  Safe path: preserve existing parser output and wire names; add backward-compatible `slugOverrides` or aliases and test canonical plus legacy routes.

### Token and motion compatibility

- Flag new hardcoded visual values or motion and any glyph, reveal or moving hover outside Labs.
  Safe path: reuse `:root` tokens; keep glyph motion in Labs, and let a hover change only colour or an underline.

### No-JS and reduced-motion rest state

- Flag content hidden without JavaScript, content that waits for a scroll, active reduced-motion parallax, or WebGL without readable fallback content.
  Safe path: put the content in the HTML at its final state, zero scroll effects, and preserve the fallback.

### Asserted behavior and strings

- Flag changes that silently invalidate behavior or strings protected by `scripts/verify-site.mjs`.
  Safe path: preserve the asserted contract, or change the implementation and its assertion together only when the owner explicitly changes that contract. Leave mechanical enforcement in CI.
