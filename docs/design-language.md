# Design Language

## Thesis

The work is the loudest thing on the page. A visitor comes to see product design, so the site around it stays quiet: one sans, paper and ink, hairlines, and a lot of space.

The glyph language is Alexander's own, and it has a place: the portrait on home, the photos on About, the 404 page and Labs. It says who made the site. It never frames, decorates or explains the product work, because next to a real product screen it reads as a costume.

## Two registers

| | Site | Labs and tools |
| --- | --- | --- |
| Type | Geist Sans, sentence case | Departure Mono headings on an 11px grid, Geist Sans for reading |
| Motion | One moving thing per page | Stepped cells, dither press, loaders |
| Hover | Colour or an underline | Markers and cells |
| Buttons | `.button` | `data-ascii-action` |
| Runtime | `motion/index.js` | `motion/labs.js` |

## Tokens

Everything comes from `:root` in `src/styles/global.css`.

- Type: `--type-title-1` to `--type-title-3`, `--type-lede`, `--type-body`, `--type-label`. Headings are weight 500 with slightly tight tracking.
- Reading measure: `--measure`. Figures may be wider than text; text is never wider than the measure.
- Space: `--space-1` to `--space-8`. Sections are separated by `--space-7` or `--space-8`, and by one hairline at most.
- Shape: `--radius-0`. Shadows are not used on the site.

## Structure

- Home: who, then Pave (three case studies), then the other work (three), then Notes and Labs as plain lists.
- Every case study is one click from home and ends with the next one.
- A case study opens with its name, one sentence, four facts and a full-width picture. The table of contents stays beside the text on desktop and folds into a bar on a phone.
- Experiments go to Labs, even when they were made for a product.

## Writing

Headings say what was done. Captions add something the picture does not show. Labels name things. The voice rules are in `AGENTS.md`.

## Accessibility and motion

Everything is readable without JavaScript, without WebGL and with reduced motion. Content is never hidden while it waits for a script. Standalone controls are at least 44px on a phone.

## Keeping it this way

The loops in `.claude/skills/site-loops/SKILL.md` and the budgets in `scripts/audit-loops.mjs` hold the site to this. `turntable-ascii-interaction-language.md` covers the portrait and the Labs turntables.
