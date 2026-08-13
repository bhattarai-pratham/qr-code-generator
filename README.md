# QR Code Generator

**A care label that prints a scannable mark while you type.**

[![Deploy to GitHub Pages](https://github.com/bhattarai-pratham/qr-code-generator/actions/workflows/deploy.yml/badge.svg)](https://github.com/bhattarai-pratham/qr-code-generator/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-black.svg)](LICENSE)
[![React 19](https://img.shields.io/badge/react-19-black.svg)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/typescript-strict-black.svg)](https://www.typescriptlang.org)

A free QR code generator for text, links, phone numbers, email, and wifi. Pick a type,
fill a short form, and the code renders as you type — there is no Generate button and no
account. Everything runs in the browser: nothing you type, **including wifi passwords**, is
sent anywhere. The result is a static code that keeps working forever — no tracking
redirect, no expiry, no rate limit behind a paywall.

**→ [Live site](https://bhattarai-pratham.github.io/qr-code-generator/)**

## Screenshots

| White stock | Black stock |
| --- | --- |
| ![The generator in light mode](screenshots/light.png) | ![The generator in dark mode](screenshots/dark.png) |

## Features

- **Five payload types** — text, URL, phone (`tel:` with an optional message body), email
  (`mailto:` with subject and body), and wifi (`WIFI:` with WPA/WPA2, WEP, or open).
- **Live generation.** A 250 ms debounce after the last keystroke builds the payload and
  redraws the mark. No submit step.
- **Validation that explains itself.** Errors appear under the field that caused them, and
  any normalisation is stated back verbatim — type `example.com/pricing` and the tag shows
  you it encoded `https://example.com/pricing`. Phone punctuation is stripped the same way.
- **Export at print quality.** PNG or SVG, at 256, 512, or 1024 px.
- **Light and dark stock**, persisted locally.
- **Keyboard-navigable type picker** (a real radiogroup: arrows, Home, End).
- **Works offline.** Fonts are self-hosted; there is no CDN and no network call at runtime.

## Privacy

There is no backend. No accounts, no auth, no analytics, no tracking, no stored history —
the payload is encoded by JavaScript on the page and never leaves it. This is a design
constraint, not a setting: the app is a static bundle with nowhere to send data to.

## Tech stack

React 19 · TypeScript · Vite (SWC) · Tailwind CSS v4 · React Router v7 · [`qrcode`](https://www.npmjs.com/package/qrcode)

Tailwind v4 is configured entirely in CSS — there is no `tailwind.config.*`. Tokens,
variants, and composite utilities live in `src/index.css`.

## Getting started

Requires **Node 22** (the version the deploy workflow uses).

```bash
git clone https://github.com/bhattarai-pratham/qr-code-generator.git
cd qr-code-generator
npm install
npm run dev
```

The dev server prints a local URL (http://localhost:5173 by default).

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with HMR. |
| `npm run build` | `tsc -b` (typecheck, project refs) then `vite build` into `dist/`. |
| `npm run build:pages` | Same build with `--mode pages`, which sets the `/qr-code-generator/` base path. |
| `npm run lint` | ESLint over the repo. |
| `npm run preview` | Serve the built `dist/` locally. |

No test runner is configured — there are no tests and no test command.

## Project structure

```
src/
  pages/Homepage.tsx      the only stateful component: type, form data, and the last result
  components/
    TagHead.tsx           title, sub-line, and the White/Black stock switch
    TypeStamps.tsx        the five-way type picker
    FieldPanel.tsx        forms generated from the field specs in types.ts
    MarkPlate.tsx         the QR plate (deliberately white in both themes, for scanners)
    OutputControls.tsx    size, format, and download
    Symbols.tsx           the five authored care symbols
  hooks/useDarkMode.ts    theme state, persisted, applied as .dark on <html>
  utils/payload.ts        buildPayload — one switch that validates and encodes each type
  utils/validators.ts     URL, email, and phone checks
  types.ts                the QRCodeType union and the field-spec map forms are built from
  index.css               the whole design system: @theme tokens, dark block, utilities
```

## Deployment

GitHub Pages, from [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every
push to `main` (or via workflow dispatch). The workflow runs `npm ci`, `npm run lint`,
`npm run build:pages`, and publishes `dist/`. There is no `gh-pages` branch and no
committed build output.

The site is served from the **`/qr-code-generator/` subpath**, which is why
`vite.config.ts` sets `base` under `--mode pages` and `BrowserRouter` takes
`basename={import.meta.env.BASE_URL}`. If you fork this, rename the repo, or add a custom
domain, both must move together — a mismatch ships a blank page with 404s on every asset.

## Adding a QR type

Two files: add the variant to the `QRCodeType` union, the `QR_TYPES` field-spec map, and
`QR_TYPE_ORDER` in `src/types.ts`, then handle it in the `buildPayload` switch in
`src/utils/payload.ts`. Forms are generated from the field specs, so there is no per-type
form component to write. A new type also needs a sixth glyph in `src/components/Symbols.tsx`,
drawn in the same grammar (28 px viewBox, 1.5 px stroke, square caps, no fills).

See [CLAUDE.md](CLAUDE.md) for the rest of the conventions.

## Documentation

- [PRODUCT.md](PRODUCT.md) — what the product is for, and the decisions that are settled.
- [DESIGN.md](DESIGN.md) — the visual system: tokens, measured contrast ratios, components.
- [CLAUDE.md](CLAUDE.md) — architecture notes and the rules a future editor could break unknowingly.

## License

[MIT](LICENSE) © 2026 Pratham Bhattarai
