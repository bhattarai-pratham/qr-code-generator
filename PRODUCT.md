# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences at once:

- **One-off visitors.** Someone who needs a QR code right now — a link to share, wifi credentials for guests, a phone number on a flyer. They arrive with no context, no account, and no patience. Success is a scannable code in seconds, with zero learning curve.
- **Recruiters and peers.** The project doubles as a portfolio piece. The same surface that serves a stranger's 20-second task is also read as evidence of the author's craft.

These are not in conflict: the fastest, most obviously well-made version of the tool serves both.

## Product Purpose

A free, in-browser QR code generator. Enter data, get a scannable code, download it.

**One surface, no modes.** Pick a type, fill a short form, and the code renders live as you type — no Generate button. Supports text, URL, phone, email, and wifi. Customization is deliberately small and inline, disclosed under the code once one exists: export size/resolution and PNG or SVG.

The previously planned Advanced view — a separate customization studio with center logo, module styling, error-correction UI, and PDF export — was **cut on 2026-08-12**. It taxed the seconds-long task with a mode switch to serve depth almost nobody asked for. It was removed from the code in the same day's build pass, along with the nav bar and its Normal/Advanced toggle.

Success = the visitor scans the result and it works, without ever signing up or handing over data.

## Positioning

Generation happens entirely in the browser. Nothing typed — including wifi passwords — is transmitted anywhere. Most hosted generators post the payload to a server, and many mint tracking-redirect URLs that can expire or be rate-limited behind a paywall. This one produces a static code that keeps working forever, for free, with no account.

## Operating Context

- Used in short bursts, often mid-task, frequently on a phone.
- Output usually ends up somewhere physical or shared: a printed flyer, a table tent, a slide, a message.
- Because output is often printed, the downloaded asset's resolution and quiet-zone margin matter as much as what is on screen.
- Wifi payloads mean the form regularly receives genuinely sensitive input.
- No installation, no onboarding, no returning session — first visit and hundredth visit are the same visit.

## Capabilities and Constraints

Confirmed today:

- QR types: text, URL, phone (`tel:` + optional body), email (`mailto:` + subject/body), wifi (`WIFI:` payload with encryption and password).
- Client-side validation for URL, email, and phone (`src/utils/validators.ts`).
- Light/dark mode toggle persisted by `useDarkMode()`, applied as a `.dark` class on `<html>`.
- Generation via the `qrcode` package: a PNG data URL for the live preview, PNG or SVG at 256/512/1024px for download.

Technical constraints:

- **Fully client-side. No backend, ever.** No server round-trip for generation, storage, or shortening.
- **No accounts, no auth, no tracking, no analytics, no stored history.**
- **Free with no paywall and no premium tier.** Do not invent pricing, upsells, or gated features.
- Stack: React 19, TypeScript, Vite, Tailwind CSS v4 (`@theme` / `@custom-variant` config in `src/index.css`, no `tailwind.config`), React Router v7.
- Static-hostable build output. Deployed to GitHub Pages from a workflow on `main` (added 2026-08-12), served from the `/qr-code-generator/` subpath — the no-backend constraint means a static host is all this ever needs.

Explicitly undecided:

- Whether saved/recent-code history exists at all (it would have to be local-only — localStorage — to respect the no-backend constraint).
- Whether additional payload types (vCard, SMS, calendar, geo) get added.

Also settled on 2026-08-12, in a live pass over the built surface: the **composition panel was cut** — the spec block under the fields stating Carries / Characters / Bytes / the encoded string. It restated what the visitor had just typed and cost the tag a whole band; normalisation is still stated back verbatim under the field that produced it, which is the part that was load-bearing. The **privacy line moved into the footer**, beside the client-side line, and is now plain secondary text on every type rather than an elevated strip on wifi. The footer's second line (`The mark is static — it never expires`) was removed. The head sub-line reads `Made in your browser · everything local`.

Settled on 2026-08-12: the `/testing` route was scaffolding and has been deleted; the "by Vi" byline was not a commitment and has been removed. An over-capacity payload is now caught where it is thrown and reported under the offending field ("That is more than one code can hold. Shorten it and the card will punch again."), with the code well left unpunched.

Settled on 2026-08-13: the project is licensed **MIT** (`LICENSE`), and the repository's README was rewritten as its front door — what the tool is, the client-side property, screenshots of both stocks, how to run it, and how it deploys. The README states no usage numbers, testimonials, or social proof, because there are none.

## Evidence on Hand

None. There are no users, testimonials, customer logos, usage numbers, press mentions, case studies, or benchmarks. Future work must not fabricate any of them — no "trusted by X people", no invented review quotes, no fake scan counts.

Real assets that do exist: `src/assets/sun.svg`, `moon.svg`, `toggleOn.svg`.

## Product Principles

1. **The task takes seconds, not minutes.** A visitor who wants one QR code should never meet a step that exists for the product's benefit rather than theirs.
2. **Nothing leaves the browser, and say so.** The privacy property is real; it should be legible to the visitor, especially where they type a wifi password.
3. **Depth is opt-in, and small.** Customization must never tax the person who just wants a code. There is one path, and extra controls appear beside a result rather than as a mode you enter first.
4. **Output is the product.** The downloaded file, at print quality and correct scannability, matters more than anything on screen.
5. **This is a portfolio surface too.** Craft is functional here: the quality of the interface is part of what the project is for.

## Accessibility & Inclusion

No product-specific standard was established. Baseline expectations apply: the light/dark toggle must not break contrast in either mode, and the QR type selector and forms must be keyboard-operable and labeled.
