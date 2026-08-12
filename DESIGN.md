---
name: QR Code Generator — Care Label
description: A satin tag, stitched down both selvedges, that prints a scannable mark while you type.
colors:
  ground: "#e4e2dc"
  satin: "#f7f6f3"
  well: "#ffffff"
  ink: "#141410"
  thread: "#6a6c66"
  edge: "#8a8880"
  rule: "#cfcdc6"
  selvedge: "#c8221a"
  mark-note: "#6a6c66"
  ground-dark: "#08080a"
  satin-dark: "#17171a"
  well-dark: "#202027"
  ink-dark: "#f2f1ec"
  thread-dark: "#9c9e98"
  edge-dark: "#75757d"
  rule-dark: "#34343a"
  selvedge-dark: "#ff4438"
typography:
  brand:
    fontFamily: "Archivo Narrow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.06em"
    fontFeature: "tabular-nums"
  brand-sm:
    fontFamily: "Archivo Narrow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.06em"
    fontFeature: "tabular-nums"
  label:
    fontFamily: "Archivo Narrow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.07em"
    fontFeature: "tabular-nums"
  micro:
    fontFamily: "Archivo Narrow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "10px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.07em"
    fontFeature: "tabular-nums"
  input:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "normal"
  helper:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
rounded:
  none: "0"
spacing:
  band: "32px"
  band-x: "24px"
  band-x-md: "40px"
components:
  stamp:
    textColor: "{colors.ink}"
    typography: "{typography.micro}"
    rounded: "{rounded.none}"
    padding: "12px 4px"
  stamp-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.satin}"
    typography: "{typography.micro}"
    rounded: "{rounded.none}"
    padding: "12px 4px"
  field-well:
    backgroundColor: "{colors.well}"
    textColor: "{colors.ink}"
    typography: "{typography.input}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
    width: "100%"
  field-label:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
  field-label-stamped:
    backgroundColor: "{colors.selvedge}"
    textColor: "{colors.satin}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "6px 8px"
  mark-plate:
    backgroundColor: "{colors.well}"
    rounded: "{rounded.none}"
    padding: "8px"
    width: "100%"
  segment:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
  segment-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.satin}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
  download-bar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.satin}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "16px"
    width: "100%"
---

# Design System: QR Code Generator

## Overview

**Creative North Star: "The Care Label"**

A QR code is a standardised mark that a machine and a person can both read. The object that carries such marks in real life — sewn into the neck of every shirt in the room — is the garment care label: tiny, exact, stacked in bands, printed in one ink on one stock, saying only true things about what the thing is made of and how to treat it. The page is that label. It fills the frame as one cut sheet of satin, stitched down both selvedges and across the head seam in thread red, divided into hard information bands by hairline rules, carrying five stamped care symbols and a white plate where the mark prints.

Density comes from information, not decoration: every band on the tag states something true about the mark, and the visitor is never silently corrected — a normalised value is stated back verbatim under the field that produced it. Depth does not exist: there is no shadow, no lift, no blur, no radius anywhere. Separation is a rule or a stitch. State is a fill: selected controls take ink and knock their text out in satin, and an error stamps the field label in thread red rather than recolouring anything.

Light and dark are two stocks, not an inversion. Light is a white satin tag on a table; dark is the same tag woven in black and printed white, which real tags ship as. The one thing that never changes is the mark plate: pure white, with a pure black code on it, in both themes, on screen and in every downloaded file.

Confirmed anti-references: **the category default** — a centred white card floating on a soft gradient with a Generate button — and **the retro-machine costume** this world replaced, which read as heavy, gimmicky and dated. Also rejected: fabric photography, paper texture, torn or frayed edges, and any imitation of material the page does not actually render.

**Key Characteristics:**
- One satin stock fills the frame; the ground shows only as the surface the tag rests on.
- Red thread appears as stitching and as error stamps — nowhere else, and never as body text.
- Two widths of one superfamily: the narrow cut prints, the regular cut is written in.
- Zero radius, two boundary weights, no shadows anywhere.
- Five authored care-symbol stamps, one stroke weight, no icon library.
- One authored motion: ink setting into the plate. Nothing else moves.
- The rendered QR is never tinted, rounded, cropped, or placed on anything but pure white.

## Colors

A restrained palette: one near-white stock, one ink, one thread red. The red occupies well under 5% of the surface and earns its rarity.

### Primary
- **Satin** (`#f7f6f3` light / `#17171a` dark): the tag stock, and the dominant field of the page. It carries every band, every rule, and all printed text.
- **Ink** (`#141410` / `#f2f1ec`): everything the label prints — headings, labels, values, filled controls, the download bar. Measured 17.09:1 on satin in light and 15.82:1 in dark.

### Secondary
- **Selvedge** (`#c8221a` / `#ff4438`): the stitching down both edges and across the head seam, the stamped error label, and error sentences. Measured 5.25:1 on satin in light and 5.23:1 in dark, so it is legible as text as well as as a fill — but it is used sparingly by choice.

### Neutral
- **Ground** (`#e4e2dc` / `#08080a`): the surface the tag rests on. Visible only as a margin around the tag from 900px up.
- **Well** (`#ffffff` / `#202027`): input wells, and the elevated privacy strip on the wifi form.
- **Thread** (`#6a6c66` / `#9c9e98`): secondary text — the sub-line, status sentences, row labels, footer. 4.92:1 light, 6.61:1 dark.
- **Edge** (`#8a8880` / `#75757d`): control boundaries — input wells, stamps, segment groups, the plate. 3.29:1 / 3.92:1 against satin, the floor for a control boundary.
- **Rule** (`#cfcdc6` / `#34343a`): hairline band separators only. Never a control boundary.
- **Mark note** (`#6a6c66`, not redefined in dark): the only fixed colour in the system. It sits on the mark plate, which is white in both themes.

### Named Rules

**The Untouched Mark Rule.** The rendered QR is always pure black on pure white with a 4-module quiet zone (`margin: 4`), in both themes, on screen and in every download. The plate is `#ffffff` literal, not a themed token. Scannability outranks the world. Nothing tints, glows, rounds, crops, or logo-stamps the code.

**The Two-Boundary Rule.** `edge` bounds anything a visitor can operate; `rule` separates bands. There is no third boundary colour and no boundary above 1px.

**The Thread-Is-Construction Rule.** Selvedge red appears as stitching (the two edge lines and the head seam) and as the error stamp. It never fills a band, never tints a control, and never carries the eye anywhere the visitor is not being asked to look.

## Typography

**Print Font:** Archivo Narrow (with `ui-sans-serif`, `system-ui`, `sans-serif`), self-hosted variable 400–700 from `src/assets/fonts/archivo-narrow-latin.woff2`
**Hand Font:** Archivo (with `system-ui`, `sans-serif`), self-hosted variable 400–700 from `src/assets/fonts/archivo-latin.woff2`

**Character:** Two widths of one superfamily, the way a real label is set. The narrow cut is everything the label itself prints — uppercase, tracked +0.07em, tabular figures, 10–32px. The regular cut is everything the visitor writes or reads in sentences. The pairing draws a hard line between the label's voice and the person's without introducing a second designer's hand.

Both faces are self-hosted `.woff2`. There is no CDN link; the page works offline.

### Hierarchy
- **Brand** (print, 600, 32px / 1.0, `+0.06em`, uppercase): the product name in the tag head. Steps down to 26px under 900px.
- **Label** (print, 600, 11px / 1.0, `+0.07em`, uppercase): field labels, the mark caption, segment buttons, the theme switch.
- **Micro** (print, 600, 10px / 1.0, `+0.07em`, uppercase): stamp names, control captions, the footer.
- **Input** (hand, 400, 17px / 1.45): entered values in every field well.
- **Helper** (hand, 400, 13px / 1.5): the privacy line, status sentences, error sentences. Capped at 62ch.

### Named Rules

**The Print-Speaks-Uppercase Rule.** The narrow cut is applied only through the `print` utility in `src/index.css` — uppercase, 600, +0.07em, tabular numerals — never re-declared ad hoc. If a string is uppercase and tracked, the label is saying it; if it is sentence case in the regular cut, a person wrote it.

**The Verbatim Rule.** Any value the app normalises or echoes back — the `Encodes` note — is rendered in the narrow cut at normal case, so the uppercase transform can never corrupt what it claims to state verbatim.

**The No-Serif Rule.** No serif display anywhere, and none of the training-default faces: Fraunces, Playfair Display, Cormorant, Lora, Crimson, Newsreader, Syne, Space Grotesk, Space Mono, IBM Plex, Inter-as-display, DM Sans, DM Serif, Outfit, Plus Jakarta Sans, Instrument Sans.

## Layout

The tag is centred with a hard cap of 1040px and, from 900px up, sits on the ground with 32px of margin and a minimum height of `calc(100vh - 5rem)`, so it reads as one object filling the frame rather than a panel that stops halfway down. Below 900px it goes edge to edge with only its top and bottom cut lines.

Inside, the tag is a vertical stack of full-width bands, each separated by a 1px `rule`. Band padding is 24px horizontally and 24–28px vertically, stepping to 40px horizontally from 900px. Field content caps at 560px so the input measure never runs past reading width; the privacy line caps at 62ch.

The `md` breakpoint is redefined to **900px** in `@theme`, not Tailwind's default 768px.

- **≥900px** — the body band splits into a two-column grid, fields left (fluid) and the mark panel right (320px fixed), divided by a 1px `edge`. The mark plate is full column width; the output controls sit beneath it.
- **<900px** — the mark panel moves above the fields (`order-first`) and its column is `sticky top-0`, so the mark stays visible while typing. In that mode the plate shrinks to 124px and sits beside its caption and status line, which keeps the sticky band short enough to leave the form usable.
- The five stamps hold one row at every width down to 320px, dropping to 10px labels rather than wrapping.

### Named Rules

**The Band Rule.** Every zone is a full-width horizontal band with a 1px rule beneath it. New content joins an existing band or becomes a new one; nothing floats between bands, and nothing is inset into a card.

**The Stitch-Runs-The-Object Rule.** The selvedge stitching spans the tag's full height on both edges and the full width of the head seam, above every band and above the sticky mark panel (`z-20`). It is construction, not an accent applied to a region.

## Elevation & Depth

**This system has no z-axis.** No shadows, no lifts, no blur as decoration, no layered panels. The two `z-index` values in the build are scroll mechanics: the mobile sticky mark panel (`z-10`) and the stitching that must stay drawn over it (`z-20`).

Separation is done with hairline rules and control boundaries. State is expressed by filling with ink and knocking the text out in satin. Hover on an unselected control is a 6% ink wash; hover on the download bar is `opacity: 0.85`.

### Named Rules

**The Flat-Tag Rule.** No `box-shadow`, no `filter: drop-shadow`, no translate-on-hover, and no imitation of a material the page does not render — no fabric texture, no bevel, no emboss, no fake fold. If something needs to read as separate, rule it or stitch it.

## Shapes

**Radius is zero everywhere**, enforced globally by `* { border-radius: 0 }` in the base layer. A tag is cut, not rounded. The only curves in the system are inside the authored care symbols.

Boundaries come in exactly two weights, both 1px, distinguished by colour: `edge` for anything operable, `rule` for band separation. There is no heavier weight anywhere.

Three composite surface treatments are declared as `@utility` blocks and used nowhere else:
- **`stitch`** — the selvedge: a vertical dashed thread at a 9px pitch, 5px stitch, in `selvedge`.
- **`seam`** — the same thread run horizontally across the head, where a tag is folded and sewn on.
- **`register`** — four corner registration marks in `edge`, filling the unprinted plate.

## Components

### Type Stamps
Five care-symbol stamps across the tag's second band, one per QR type.
- **Semantics:** a `role="radiogroup"` with arrow keys in both axes, Home, End, and a single tab stop via `tabIndex` following selection. Never a row of buttons.
- **Shape:** five equal grid columns, 1px `edge`, zero radius, a 28px symbol above a micro-type name.
- **Selected:** ink fill, satin knockout on both symbol and name.
- **Unselected:** ink on satin; hover fills `bg-ink/[0.06]`.
- **Symbols:** authored SVG in one care-symbol grammar — 28px square viewBox, 1.5px stroke, square caps, mitre joins, no fills. Five glyphs: framed document, globe, handset, envelope, signal fan. Adding a type means drawing a sixth in the same grammar; an icon library or a Unicode glyph is not an option.

### Fields
A print-face label above a `well`-coloured input, bounded 1px in `edge`.
- **Focus:** the border goes to ink, and the global 2px `:focus-visible` outline sits 2px outside it. Never removed, never replaced by colour alone.
- **Labels:** every field has a real `<label htmlFor>`; no placeholder ever stands in for a label. Required fields carry an `aria-hidden` asterisk.
- **Error:** the label is **stamped** — a selvedge-red block with satin knockout — and a sentence in the regular cut sits below the field, wired through `aria-describedby` with `aria-invalid`. Never a toast, never a modal.
- **Normalisation note:** where raw input is normalised, a micro-type `Encodes` caption states the encoded value verbatim beneath the field.
- **Select:** `appearance-none` with an authored 12px chevron in the same stroke grammar as the stamps.
- **Passwords:** the wifi password field is a real `type="password"`.

### Mark Plate
The signature component: a square plate at 1:1, bounded 1px in `edge`, **pure white in both themes**, with 8px of padding around the code.
- **Empty state:** the `register` corner marks with a micro-type `No mark yet`. Not a spinner, not placeholder copy.
- **Print:** the code lands via the `print` keyframe — blur 2.5px and scale 1.035 resolving to sharp over 260ms on an exponential ease-out — reading as ink setting into the plate. It runs on the debounce settle because the `<img>` is keyed on its data URL.
- **No loading state:** generation is sub-frame. The print is the feedback.
- **Live region:** `aria-live="polite"` announcing in sentences — "Waiting for input — the plate is blank.", "Printed. The mark matches what you typed.", "Not printed — see the note under the field."
- **Rendering:** `image-rendering: pixelated`, so modules stay hard-edged at any scale.

### Output Controls
Appear only once a mark exists: size (256 / 512 / 1024), format (PNG / SVG), then the download bar.
- **Segments:** print-face buttons in an `edge`-bordered group, selected = ink fill with satin knockout. Each group is a `role="group"` labelled by a micro-type caption; buttons carry `aria-pressed`.
- **Download:** a full-width ink bar naming exactly what it hands over (`Download — PNG 512 px`).
- **Duplication:** two instances mount, one per breakpoint; both generate label ids with `useId()` so the duplicated markup never duplicates an id.

### Tag Head
The first band: the product name in the brand step, a true sub-line beneath it, and the stock switch at the right. The sub-line shortens to `Made in your browser` under 640px.

### Stock Switch
A print-face two-state toggle (`White` / `Black`) as a `role="radiogroup"` of two radios, `edge`-bordered, selected = ink fill with satin knockout. Persisted by `useDarkMode()` as a `.dark` class on `<html>`, which swaps the whole token block.

### Privacy Line
Helper text in the footer band, left of the client-side line, present always — plain secondary text in `thread`, never boxed and never elevated, including on the wifi form, where the wording changes to name the password. It states the real property: nothing typed leaves the browser. It is a fact, not a badge: no lock icon, no shield.

### Named Rules

**The Reduced-Motion Rule.** `prefers-reduced-motion: reduce` collapses all animation and transition durations to `0.01ms` globally: the mark appears instantly and the stamp fill jumps. Nothing else changes, because nothing else moves.

## Do's and Don'ts

### Do:
- **Do** paint every surface with `--color-ground`, `--color-satin`, `--color-well`, or `--color-ink`. A literal hex will not follow the theme — the one deliberate exception is the mark plate.
- **Do** bound operable things in `edge` and separate bands with `rule`.
- **Do** apply the narrow cut through the `print` utility, uppercase, at 10–32px, and nowhere else.
- **Do** state normalisation back to the visitor verbatim, in the narrow cut at normal case.
- **Do** implement any new multi-choice control as a `role="radiogroup"` with arrow/Home/End keys and a single tab stop, matching the stamps and the stock switch.
- **Do** draw any new icon in the care-symbol grammar: 28px square, 1.5px stroke, square caps, no fill.
- **Do** render the QR pure black on white with `margin: 4` in every context, screen and file.

### Don't:
- **Don't** tint, glow, round, crop, or logo-stamp the rendered mark, or place it on anything but pure white.
- **Don't** add a `box-shadow`, a hover lift, a blur used as decoration, or any corner radius. `* { border-radius: 0 }` is load-bearing.
- **Don't** introduce a third boundary colour or a weight above 1px.
- **Don't** fill a band with selvedge red or set it as body text. It is stitching and stamps.
- **Don't** add a Generate or Submit button. The label is always live on a 250ms debounce; a submit affordance would imply a server that does not exist.
- **Don't** imitate material the page does not render: no fabric texture, no fake fold or bevel, no photographed tag, no frayed edge.
- **Don't** put a kicker or eyebrow above a heading, or reach for an icon font or emoji where a drawn symbol belongs.
- **Don't** remove `:focus-visible` outlines or replace them with a colour-only cue.
- **Don't** use a `dark:` variant for colour. Dark redefines the same `--color-*` properties under `.dark`; a `dark:` variant splits the source of truth.
