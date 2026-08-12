# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Vite dev server
npm run build    # tsc -b (typecheck, project refs) then vite build
npm run lint     # eslint over the repo
npm run preview  # serve the built dist/

npm run build:pages  # same build, but with base=/qr-code-generator/ for GitHub Pages
```

No test runner is configured — there are no tests and no test command.

## Deployment

GitHub Pages, from `.github/workflows/deploy.yml` on every push to `main` (or via workflow dispatch). The workflow runs `npm ci`, `npm run lint`, `npm run build:pages`, and publishes `dist/` — there is no `gh-pages` branch and no committed build output.

The site is served from a **subpath** (`/qr-code-generator/`), which is why `vite.config.ts` sets `base` under `--mode pages` and `BrowserRouter` takes `basename={import.meta.env.BASE_URL}`. Both must move together if the repo is renamed or a custom domain is added; a mismatch ships a blank page with 404s on every asset.

## Product constraints

`PRODUCT.md` is the source of truth for product decisions and `DESIGN.md` for the visual system; both are binding on new work. Load-bearing constraints:

- **Fully client-side, no backend, ever.** Generation, storage, and shortening all happen in the browser; nothing typed (including wifi passwords) may be transmitted.
- **No accounts, auth, tracking, analytics, or stored history.** No paywall or premium tier — do not invent pricing or gated features.
- **No fabricated social proof.** There are zero users, testimonials, logos, or usage numbers; never invent them.

## Architecture

React 19 + TypeScript + Vite (SWC plugin) + Tailwind v4 + React Router v7 SPA. One surface at `/`; the router is kept for a single route.

**State flow.** `src/pages/Homepage.tsx` is the only stateful owner: `type`, `formData`, and one `result` object (`{ payload, url }`) holding what the last settled keystroke produced. Everything below it is presentational. There is no global store or context, and no Generate button — a `useEffect` debounces 250ms after the last keystroke, builds the payload, and calls `QRCode.toDataURL`.

Two rules that look arbitrary but are not:

- `result` is deliberately **kept across edits** so the plate never flickers mid-typing; it is cleared in `handleFieldChange`/`handleTypeChange`, not in the effect. Clearing it inside the effect body trips `react-hooks/set-state-in-effect` and reintroduces the flicker.
- The `<img>` is keyed on its data URL so the print animation restarts on each new code.

**Adding a QR type is two files.** `src/types.ts` holds the `QRCodeType` union, the `QR_TYPES` field-spec map, and `QR_TYPE_ORDER`; `src/utils/payload.ts` holds `buildPayload`, one switch that validates (via `src/utils/validators.ts`) and encodes (`tel:`, `mailto:` + URLSearchParams, `WIFI:` with escaping). Forms are generated from the field specs — there are no per-type form components. `buildPayload` returns `{ data, error, field, note }`: `error`/`field` place the message under the offending input, `note` states a normalised value back to the visitor (bare hostnames get `https://`, phone numbers get punctuation stripped).

**Tailwind v4, no config file.** There is no `tailwind.config.*`. Everything is CSS in `src/index.css`: `@theme` for color/font/spacing tokens, `@custom-variant dark (&:where(.dark, .dark *))` replacing v3's `darkMode: "class"`, and `@utility` for the world's four composite utilities (`print`, `stitch`, `seam`, `register`). Dark mode **redefines the same `--color-*` custom properties under `.dark`** rather than using `dark:` variants — v4 utilities compile to `var(--color-…)`, so the whole surface re-themes from one block. Note `--breakpoint-md` is overridden to **900px**.

`--color-ground` paints the surface the tag rests on and `--color-satin` the tag itself. Do not paint a surface with a literal color — it will not follow the theme. The one deliberate exception is the mark plate in `MarkPlate.tsx`: it is literal `bg-white` in both themes because a tinted or inverted QR fails real scanners.

**Contrast is load-bearing, not decorative.** `--color-edge` bounds anything operable (≥3:1); `--color-rule` only separates bands. `--color-thread` is secondary text; `--color-selvedge` is stitching and error stamps. `DESIGN.md` §2 records the measured ratios.

**`qrcode` types are hand-rolled.** `src/qrcode.d.ts` declares `toDataURL`, `toCanvas`, and `toString` (SVG export). Using any other API from the package requires extending that declaration.

**Fonts are self-hosted.** `src/assets/fonts/*.woff2` (Archivo Narrow, Archivo), declared with `@font-face` in `src/index.css`. No CDN link; the page must work offline. The narrow cut prints (uppercase, via the `print` utility); the regular cut is what the visitor writes.

**Icons are authored.** `src/components/Symbols.tsx` holds the five care-symbol stamps: 28px square viewBox, 1.5px stroke, square caps, no fills. A sixth QR type needs a sixth glyph in that grammar — no icon library, no emoji.

**Barrel exports.** `src/components/index.ts` and `src/pages/index.ts` re-export; import from the barrel to match surrounding code.

## Keep the docs current

`PRODUCT.md`, `DESIGN.md` and this file are part of the deliverable, not a write-up done afterwards. **Every change that touches what they describe updates them in the same commit as the code** — no "I'll document it later".

- A component added, removed, or restyled → its entry in `DESIGN.md` §Components, plus any token, typography, or layout section that named it. Deleting a component means deleting its section, not leaving it as history.
- A product decision (a feature cut, a constraint settled, copy that states a real property) → a dated line in `PRODUCT.md`. Dates are absolute, never "today".
- An architectural rule a future editor could break unknowingly (state ownership, a load-bearing hack, a file that must change in pairs) → this file.
- `.impeccable/` is local design-skill state and is gitignored. Nothing in it counts as documentation; if a decision matters, it belongs in `PRODUCT.md` or `DESIGN.md`.

If a change makes a documented rule false, fix the rule in the same pass. A doc that lies is worse than no doc.
