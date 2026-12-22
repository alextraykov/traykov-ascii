---
name: site-loops
description: Run one of the six audit loops that keep traykov.cc calm and easy to click through (structure, motion, writing, coherence, break, reach). Use for "run the site loops", "audit the site", "this feels busy again", or after any change to the home page, a case study or the navigation.
argument-hint: "[structure | motion | writing | coherence | break | reach | all]"
---

# Site loops

Six loops, each with one question, one measure and a point where it stops. The motion and break loops hand the judgement to [Emil Kowalski's skills](https://github.com/emilkowalski/skills); `ask-emil` is the router that picked them. Install once:

```bash
npx skills@latest add emilkowalski/skills
```

## How a loop runs

1. Build and measure: `npm run build && npm run audit:loops`. It prints one row per page and lists what broke a budget. The budgets live at the top of `scripts/audit-loops.mjs`.
2. Take screenshots of the page at 1440 and 390, light and dark. The numbers find problems, and your eyes decide.
3. Change **one** thing. Prefer deleting to adjusting, and adjusting to adding.
4. Build and measure again. Keep the change if the number moved the right way and the screenshot is no worse. Otherwise take it back.
5. Stop at the loop's stop line, or after five changes. Report what changed, what was left alone on purpose, and the numbers before and after.

Never raise a budget to make a run pass. Never cut a fact, a credit or a caveat to save words. Finish with `npm run verify`, `npm run build` and `npm run check:browser`.

With no argument, run the one loop whose budget is broken. With `all`, go in the order below, because structure decides what is left to polish.

## 1. Structure

**Question:** can a stranger find the Pave work, open it and reach the next case without going back?

- The first case study starts inside the first screen, and home is five screens or shorter.
- Every public case study is one click from home. The supporting study is one click from the case it belongs to.
- Every case ends with a next one. No page is a dead end.
- Experiments live in Labs. If something is not product work that a hiring manager would discuss, it does not go in the work list.

**Stop** when the structure budgets pass, and you can get from home through all three Pave cases using only the page and its Next link.

## 2. Motion

**Question:** what does this movement tell the reader? If the answer is nothing, delete it.

- Run `/remove-animations` on the page first. The burden of proof is on the motion.
- Run `/review-animations` on whatever survived.
- One thing moves on its own per page: the portrait on home, the photos on About. Recordings can be paused.
- Nothing waits for a scroll to appear. Outside Labs, a hover changes colour or an underline and nothing else.

**Stop** when the motion budgets pass and every remaining animation has its purpose written down in one sentence.

## 3. Writing

**Question:** would Alexander say this sentence out loud to another designer?

Read the page top to bottom and cut, in this order: labels that repeat the heading under them, sentences that describe the page instead of the work, a second sentence that says the first one again, captions that describe what the picture shows, and closing lines that try to be quotable.

- Follow the case-study voice in `AGENTS.md`. Facts, credits and the difference between shipped and explored are never cut.
- Labels name things. They do not decorate: no numbering, codes, slashes or version stamps.
- Home stays under 250 words and a case study under 2,300.

**Stop** when a full read finds nothing to cut.

## 4. Coherence

**Question:** is the work the loudest thing on the page?

- Glyphs, cells, dither and Departure Mono belong to the portrait, the About photos, the 404 page and Labs. They never frame product work.
- Work pages use Geist Sans, hairlines, tokens and square corners.
- Put home, one case, About and Labs side by side. If one looks like a different site, fix that one.

**Stop** when the coherence budgets pass in light and dark.

## 5. Break

**Question:** what happens to somebody with a small phone, no JavaScript, reduced motion or a slow connection?

- Run `/break-ui` on the page.
- Nothing scrolls sideways at 320 or 390. Standalone controls are at least 44 px on a phone.
- The words are there without JavaScript. The portrait is there without WebGL.
- With reduced motion nothing moves unless it is asked to.

**Stop** when the break budgets pass and `npm run check:browser` reports nothing new.

## 6. Reach

**Question:** did anyone come, and did they open a case?

This is the only loop that can change traffic, and it needs numbers the repository does not have. Ask for them from Vercel, under Analytics, for the last 30 days: visitors, top pages, referrers and countries. Never guess them.

- Read them as a path: home → a case → a second case. Work on the step that loses the most people.
- Few visitors at all: the site is not the problem, distribution is. Pick one case or note a week and post it where designers already are, linking to that page and not to home.
- Visitors on home and few on a case: go back to loop 1.
- Before sharing a page, check its title, description and preview image as they will appear in the post.

**Stop** when there is one change to try and one number to look at in two weeks. Write both down.
