# Learnings from emilkowal.ski and aiforui.dev

**What this is:** the layout, spacing, colour and type choices that make Emil Kowalski's two sites feel calm, and how each one maps onto the Locus docs.
**How it was measured:** computed styles read in the browser at 1512 px wide, on the home page, an article (`/ui/great-animations`) and the aiforui.dev landing page.
**Date:** 3 December 2026

---

## 1. The short version

1. **One column, one size.** On emilkowal.ski almost everything is 16 px, in a single 644 px column. Hierarchy comes from weight and colour, not from size.
2. **Space separates; lines and boxes don't.** Sections sit 128 px apart. Nothing has a card, a shadow or a divider rule.
3. **Warm off-white, warm near-black.** The page is `#FDFDFC` and text is `#21201C` (Radix Sand 1 and 12). Nothing is pure white or pure black.
4. **Two text colours do all the work.** The primary text is Sand 12, and secondary text (descriptions, the intro paragraph) is Sand 11, `#63635E`. Captions step down once more, to Sand 10 at 12 px.
5. **Quiet links.** Links keep the text colour and carry a light Sand 8 underline (`#BCBBB5`), so a paragraph full of links still reads as a paragraph.
6. **Generous line height for reading, tight for labels.** Paragraphs use 16/26.4 (1.65). Labels and list rows use 16/24.
7. **The marketing site turns up only the size.** aiforui.dev uses the same page colour, an h1 of 48/52 with −1.2 px tracking (−0.025em), and h2s of 26/32 with −0.65 px. Body copy sits at 18/28.8 in `#404040`.

---

## 2. Measured values

### Colour (Radix Sand)

| Role | emilkowal.ski | Hex | Used for |
| --- | --- | --- | --- |
| Page | Sand 1 | `#FDFDFC` | `body` background on both sites |
| Subtle surface | Sand 2 | `#F9F9F8` | Inline `code` background, hairline borders |
| Hairline | Sand 4/5 | `#E9E9E7` | Inline `code` border, code block border |
| Link underline | Sand 8 | `#BCBBB5` | `text-decoration-color` on every link |
| Caption | Sand 10 | `#82827C` | 12 px figure captions |
| Secondary text | Sand 11 | `#63635E` | Intro paragraph, list descriptions |
| Text | Sand 12 | `#21201C` | Body, headings, names |

### Type

| Element | Size / line height | Weight | Tracking | Colour |
| --- | --- | --- | --- | --- |
| Site name, section labels ("Today", "Projects") | 16 / 24 | 500 | normal | Sand 12 |
| Article title (h1) | 16 / 24 | 600 | normal | Sand 12 |
| Article h2 | 16 / 24 | 550 | normal | Sand 12 |
| Body paragraph | 16 / 26.4 | 400 | normal | Sand 12 (articles), Sand 11 (home intro) |
| Caption | 12 / 16 | 400 | normal | Sand 10 |
| Inline code | 13.7 / 22.6 (0.857em) | 400 | normal | Sand 12 on Sand 2, 1 px Sand 5 border, 6 px radius |
| aiforui h1 | 48 / 52 | 575 | −1.2 px (−0.025em) | `#000` |
| aiforui h2 | 26 / 32 | 500 | −0.65 px (−0.025em) | `#000` |
| aiforui lead | 20 / 28 | 400 | normal | `#404040` |
| aiforui body | 18 / 28.8 | 400 | −0.01em | `#404040` |

### Space

| Measure | Value |
| --- | --- |
| Content column | 644 px, centred (about 40rem) |
| Header to first section | 128 px |
| Between sections | 128 px |
| Section label to content | 16–24 px |
| Paragraph to paragraph | 26 px (one line height) |
| Before an article h2 | 56 px; after it 20 px |
| Figure | 28 px above, 32 px below |
| List rows | 12 px vertical padding, pulled out by −12 px margin so a hover background has room without shifting the text |
| aiforui sections | 80–164 px apart |

---

## 3. Principles behind the numbers

- **Let the reader find the rhythm.** A single line height (24–26 px) sets every vertical gap: one line between paragraphs, two lines before a heading, five lines between sections.
- **Fewer type sizes is calmer.** Three sizes cover a whole article: 16, 13.7 (code) and 12 (captions). Each extra size is something the eye has to reconcile.
- **Weight steps are small.** 400, 500, 550, 600. Nothing is bold enough to shout.
- **Grey text is warm grey.** Sand's slight yellow cast stops the page feeling clinical, and it pairs with an off-white page instead of fighting it.
- **Containment is the last resort.** Projects are rows, not cards. A row gets a background only on hover.
- **The secondary colour carries a lot.** Descriptions, dates and intros sit in Sand 11, so the eye lands on names and titles first, without anything being bigger.
- **Headings are tight, body is loose.** Large display type gets −0.025em; body text keeps normal tracking and a loose 1.65 line height.

---

## 4. Applied to Locus Design docs

The Locus brand keeps its square containers, pill buttons, ruled lines, `locus-eyebrow` and its own type families (IBM Plex Sans, Archivo, Plex Mono). The learnings change colour, rhythm and weight, not identity.

| Area | Before | After | Why |
| --- | --- | --- | --- |
| Light page colour | `#F4F4F5` (zinc) | `#FDFDFC` (Sand 1) | Emil's warm off-white; calmer than a grey page |
| Surfaces (cards, inputs, popovers) | `#FFFFFF` | `#FFFFFF` on a Sand 1 page | They still lift slightly off the page, without a grey band around them |
| Text, primary buttons | `#09090B`, button `#18181B` | `#21201C` (Sand 12), button ink `#FDFDFC` | Warm near-black; less contrast vibration on an off-white |
| Secondary text | `#52525B` | `#63635E` (Sand 11) | Emil's secondary colour; still 6.0:1 on the page |
| Faint text | `#636369` | `#6F6E69` (between Sand 10 and 11) | Emil's Sand 10 is only 3.8:1, which fails AA for the meta text Locus puts in `faint`. This keeps the warmth at 4.9:1 |
| Muted fill / accent | `#EBEBED` | `#E9E8E6` (Sand 4) | Secondary buttons, hover rows and tags; same weight as before, now warm |
| Borders | 9% foreground mix | Unchanged formula, now 9% of Sand 12 (about `#EAEAE8`) | The mix picks up the warm foreground, landing on Emil's `#E9E9E7` hairline |
| Links in prose | underline in `border` colour | underline in Sand 8, text colour unchanged, `text-underline-offset: 3px` | Quiet links that still read as links |
| Prose body | 15 px, `leading-relaxed`, max 68ch | 15 px / 1.65, Sand 11, max 65ch; the lead is 17 px | Reading text gets Emil's line height; the docs stay a touch denser than a blog |
| Page title | 30 px semibold, −0.02em | 30 px, 32 px from `sm`, weight 600, −0.025em, balanced wrapping | aiforui's display tracking |
| Prose h2 / h3 | 600 / 500, h2 56 px above | 550 / 500, h2 64 px above and 16 px below, −0.02em | Space announces a section; weight confirms it |
| Reading column | `max-w-3xl` (768 px) | 720 px article, prose capped at 65ch (about 600 px), 96 px of space after the last section | Close to Emil's 644 px line length |
| Home and Shells | 96 px between Home sections | 128 px between Home sections; −0.025em on h1 and h2; leads at 1.65 | Emil's section spacing and display tracking |
| Inline code | `bg-muted`, square | Sand 2 fill, 1 px Sand 5 hairline, 0.875em | Emil's code chip, with Locus's square corners kept |
| Page header | Title and actions on one row everywhere | Actions stack under the title below `sm` | Fixes word-by-word title wrapping (audit D6) |

Where the code lives: the palette is in `src/locus-overrides.css` (top block), prose in `src/index.css`, headings in `src/DocBody.tsx` and the page header in `src/App.tsx`.

**Dark mode** is unchanged: Emil's site has no dark-theme page colour that maps more calmly than Locus's existing dark palette.

---

## 5. Typeface

| | emilkowal.ski / aiforui.dev | Locus docs, before | Locus docs, now |
| --- | --- | --- | --- |
| Text | Inter Variable (100–900) | IBM Plex Sans | Inter Variable, with the optical-size axis |
| Headings | The same Inter | Archivo | Inter: one family, with hierarchy from weight and tracking |
| Features | `cv01` (plain 1), `ss03` (round quotes and commas) | none | `cv01`, `ss03` on text; off for code |
| Smoothing | `antialiased` | browser default | `antialiased` |
| Display weight | 575 (aiforui h1), 500 (h2) | 600 | 575 on page titles and the Home hero; 550 on h2 |
| Code | A self-hosted mono under a generic alias (not identifiable) | IBM Plex Mono | IBM Plex Mono (kept) |
| Wordmark | n/a | Archivo | Archivo (kept: it's the logo) |

The fonts come from `@fontsource-variable/inter/opsz.css`; the overrides are in the Typography block of `src/locus-overrides.css`. The Brand → Type page still describes Locus's own families, because that page documents the package, not this site.

## 6. Components

**Toast.** Emil wrote Sonner, and the Locus `Toaster` is Sonner underneath, with its signature behaviour switched off. `src/Toasts.tsx` puts Sonner's defaults back:

| Before (Locus) | After (Sonner as Emil ships it) | Why |
| --- | --- | --- |
| `expand` on: every toast laid out flat | Collapsed stack of 3 that fans out on hover, 14 px gap | Sonner's stacking keeps several toasts calm and in one spot |
| Square corners, no shadow | 8 px radius, `0 4px 12px rgb(0 0 0 / 0.1)` | Sonner's own card, lifted off the page |
| 360 px, Locus text classes | 356 px, 13 px text, Sonner's title, description and buttons | Sonner's measured defaults |
| Phosphor icons | Sonner's icons | The originals |
| `theme="system"` (follows the OS) | Follows the docs' theme switch | Toasts were showing the OS theme, not the page's |

Colours still come from Locus tokens, so toasts match the Sand palette and dark mode.

**Search.** An earlier version of this doc said Emil's sites have no search. That was wrong: aiforui.dev/skills has a ⌘K search, measured and applied in section 7.

---

## 7. Interface language from aiforui.dev/skills

Measured on the skills pages in light and dark: sidebar, header controls, skill cards, ⌘K search and the call to action. Applied in `src/emil-theme.css`.

### Colour library

| Role | Light | Dark | Locus token |
| --- | --- | --- | --- |
| Page | Sand 1 `#FDFDFC` | `#111110` | `--locus-background` |
| Card | `#FFFFFF` | `#141414` (Locus: `#161615`) | `--locus-surface` |
| Hover / active row | Sand 3 `#F1F0EF` | `#2A2A28` | `--locus-muted` |
| Nav and control text | `#43423D` (a darker Sand 11) | `#B5B3AD` | `--emil-ink-2` |
| Text | `#21201C` | `#FFFFFF` (Locus: Radix `#EEEEEC`) | `--locus-foreground` |
| Group labels | Sand 10 at 80% | — | `--locus-faint` |
| Focus | `#0082FB`, 2 px | `#41A4FF` | `--emil-focus` |
| Selected search row | Blue 3 `#E6F4FE` | `#0D2847` | `--emil-select` |
| Call to action | Gradient `#41A4FF → #0082FB` | same | Default Button (`#1A86F7 → #0068D6`, see below) |

The greys are Radix Sand and the blue is Radix Blue. His shadows come from Vercel's Geist scale.

### Shadows instead of borders

| Token | Value (light) | Used for |
| --- | --- | --- |
| border-small | `0 0 0 1px #00000014, 0 2px 2px #0000000a` | Cards, glass buttons, inputs |
| border-medium | border-small + `0 8px 8px -8px #0000000a` | Hover on cards and glass buttons |
| menu | ring + `0 1px 1px`, `0 4px 8px -4px`, `0 16px 24px -8px` | Popover, dropdown, select, hover card, navigation menu |
| modal | ring + `0 1px 1px`, `0 8px 16px -4px`, `0 24px 32px -8px` | Dialog, alert dialog, sheet, ⌘K search |
| tooltip | ring + `0 1px 1px`, `0 4px 8px` | Tooltip |

In dark mode the ring becomes 10% white.

### Radius: concentric corners

| Surface | aiforui.dev | Locus |
| --- | --- | --- |
| Skill card | 20 px, 8 px padding, media inside at 12 px | Rule Grid cells and live-example frames: 20 px outside, 12 px inside |
| Search dialog | 16 px | Dialog, alert dialog, ⌘K: 16 px |
| Search row | 12 px | ⌘K rows: 12 px. Menus: 12 px panel, 8 px items |
| Sidebar row | 6 px | Docs and app sidebar rows: 6 px |
| Header controls, CTA | Pill | All buttons stay pills (Locus already used pills) |
| Base token | — | `--locus-radius: 10px` (was 0): sm 6, md 8, lg 10, xl 14, 2xl 18 |

### States

| Control | Rest | Hover | Press | Focus |
| --- | --- | --- | --- | --- |
| Default button (CTA) | Blue gradient, inner highlight, 1 px blue ring, hairline text shadow | `brightness(1.05)`, 200 ms | `scale(0.97)` | 2 px blue ring |
| Outline button | White at 68%, 6 px backdrop blur, border-small, `#43423D` text | border-medium, text to Sand 12 | `scale(0.97)` | 2 px blue ring |
| Secondary button | Sand 3 fill | Sand 4 | `scale(0.97)` | 2 px blue ring |
| Sidebar row | Transparent, 14 px, `#43423D` | Sand 3, Sand 12 text, 150 ms | — | 2 px blue ring |
| Current page | Sand 3, weight 500 | — | — | — |
| Card link | border-small | border-medium, 200 ms strong ease-out | — | 2 px blue ring |
| Input | Card fill, border-small | — | — | 1 px blue ring + a 3 px wash at 18% |

On touch screens, sidebar rows grow to 40 px. Hover styles only apply with a fine pointer.

**Accessibility adjustment:** white text on Emil's `#41A4FF → #0082FB` gradient is 2.6–3.9:1. Locus uses the same gradient one step deeper (`#1A86F7 → #0068D6`, 4.6:1 at the centre) so button labels pass AA. Dark-mode faint text is `#8F8E88`, not `#7C7B74`, for the same reason.

### ⌘K search

- **Panel:** 600 px wide, 12vh from the top (not centred), 16 px radius, page-coloured, modal shadow.
- **Input:** 56 px tall with 18 px text.
- **Rows:** 12 px radius, 10 × 12 px padding; the selected row is Blue 3.
- **Group labels:** 13 px Sand 10, sentence case.
- **Ranking:** rows now match on the page title, with section names as keywords, so "dialog" ranks Dialog and Alert Dialog first.
- **Motion:** none on open or close, because it's keyboard-driven.

### Expandable search (new variant)

`src/MorphSearch.tsx` is a 34 px glass magnifier that stretches into a search pill. It's in the docs header below 1024 px; Enter opens the ⌘K palette with the query.

| Phase | Motion |
| --- | --- |
| Open (click) | `clip-path` reveals the bar over 280 ms on `cubic-bezier(0.23, 1, 0.32, 1)`; the magnifier glides to the start of the bar on the same curve; text and the `esc` hint fade in with a 2 px blur, 200 ms, 60 ms behind |
| Close | 200 ms, same curve: the exit is faster than the entry |
| Keyboard open or close | Instant |
| Reduced motion | 150 ms fade, no stretch or glide |

It uses `clip-path` rather than `width`, so it never triggers layout. There's no bounce, because it's a frequently used control.

### Loader

The Locus Spinner draws Sonner's twelve-bar loader: a bar mask with a fading trail, stepping round once per second (`steps(12)`). Under reduced motion it keeps turning at half speed, because it's the only sign of progress.

### Search page and hover

Both variants are documented with live examples at `/overlay/search` (Components → Overlay → Search). The page lives in `src/content/local-pages.ts`, so regenerating `pages.json` keeps it. The pill is `src/SearchPill.tsx`, also used in the header.

Hover (mouse and trackpad only):

| Variant | Hover |
| --- | --- |
| Pill | Medium shadow; magnifier −12° and ×1.08; label 2 px right; shortcut to full ink, all 200 ms. A soft band of light crosses the glass once, 700 ms. |
| Expandable | The glass peeks 6 px wider and the magnifier slides 3 px into the space and tilts; the ring and drop shadow firm up, 200 ms. The same light crosses the circle. |

The light only plays on the way in; moving off resets it instantly, so it never runs backwards. Hover is frequent, so everything a user waits on stays at 200 ms; the 700 ms sweep is decoration nobody waits for. Reduced motion turns off the sweep, tilt and peek.

## 8. One hover language for every component

`src/hover.css`. The search hover was the starting point; Emil's rule set the limits. Hover happens dozens of times a day, so it should be near-imperceptible, and the cinematic part is saved for the few things on a screen that deserve it.

| Tier | Components | Hover | Timing |
| --- | --- | --- | --- |
| Signature | Primary and destructive buttons; outline (glass) buttons; both search variants | Primary: 5% brighter. Outline: the ring lifts to the medium shadow. All: one band of light across the surface on the way in | 200 ms; sweep 700 ms |
| Lift | Card links, Input, Textarea, Select trigger, Input Group | The 1 px ring firms from 8% to 14% (cards and glass buttons step up to the medium shadow) | 150–200 ms |
| Lift | Checkbox, Radio (unchecked) | Outline darkens to 55% ink | 150 ms |
| Lift | Switch (off) | Track darkens to 34% ink | 150 ms |
| Lift | Slider thumb | A soft 5 px halo | 200 ms |
| Ink | Tabs (inactive), Nav Tabs, sidebar rows, Breadcrumb, Pagination | Colour to full ink. Nav Tabs show a faint preview of the active underline | 150 ms |
| Ink | Accordion | The label rests a step softer and inks up; a soft underline (32% ink) fades in and glides up under the words from 8 px to 4 px; the chevron dips 1 px. An open item's label stays in full ink | 200 ms colour, 240 ms underline |
| Lift | Every glyph in a button, in any combination: icon only, icon before or after a label, icons inside the copy and save swap, toggles, input-group buttons, sidebar and close buttons | Hover: the glyph grows 8% (12% on icon-only buttons), and ghost icon buttons swell a Sand 3 disc in from 85%. Press: the glyph dips to 90% (84% icon-only) in 100 ms and springs back over 200 ms, on top of the button's own 97% press. Trailing glyphs on link buttons lean 2 px forward instead. Spinners are left alone | Hover 200 ms, press 100 ms in / 200 ms out |
| Ink | Ghost buttons | Sand 3 fill | 200 ms |
| Ink | Link buttons | The underline draws itself from the left edge of the text and leaves through the right, as one stroke; a trailing icon leans 2 px toward where the link goes. Keyboard focus shows it at once | 200 ms in, 150 ms out |
| Ink | Every list: Dropdown, Context Menu, Menubar, Select, Combobox and Command items; sidebar and docs-nav rows; Navigation Menu links; Item; Table rows; Toggle Group; Pagination | The highlight arrives at once and leaves over 180 ms, so moving down a list leaves a short tail and the highlight reads as gliding. The row's icon inks up with it | In: instant, so keyboard steering never lags. Out: 180 ms |

Rules that keep it calm:

- **The sweep is for buttons, not rows.** Primary, outline and search controls sweep once on the way in. Rows, tabs and fields never do, so a busy screen stays quiet.
- **Nothing you're reading moves.** Hover changes colour, rings and shadows. Small icon motion is the exception (a chevron dips 1 px, a magnifier tilts).
- **Same curve everywhere:** `cubic-bezier(0.23, 1, 0.32, 1)`, easing in and out.
- **Pointer only.** Every hover sits inside `@media (hover: hover) and (pointer: fine)`, so taps never leave a stuck state.
- **Reduced motion:** the sweep, chevron dip, glyph growth and disc swell are off, and the link underline appears without travelling; colour and shadow changes stay.

## 9. Child motion: content follows its parent

`src/children.css`. Before this, containers animated but their content was simply revealed: an accordion's height grew while the text inside sat there at full strength, so it read as popping in. Now the content takes one small step behind its parent, on the same curve.

**The step:** fade in, rise 4 px, clear a 2 px blur, 240 ms on `cubic-bezier(0.23, 1, 0.32, 1)`, starting 40–120 ms after the parent so the container leads and the content settles into it. Closing is quicker: the content fades and lifts 2 px in 140 ms.

| Parent | Parent motion | Content |
| --- | --- | --- |
| Accordion | Unfolds over 320 ms on the drawer curve; folds over 240 ms on the soft in-out curve. The chevron turns on the same curve and length | Comes into focus with the panel: drifts down 6 px (the way the panel opens), sharpens from a 3 px blur and fades in, 380 ms, 60 ms behind. On close it fades and lifts in 160 ms, gone before the edge reaches it. In Reading: slower, fade only |
| Collapsible | Had none; now the accordion's height reveal | Steps in 40 ms behind |
| Tabs | Panel swap | The new panel steps in |
| Dialog, Alert Dialog | Zoom 200 ms | Header, body, footer at 60, 90 and 120 ms |
| Sheet, Drawer | Slide 400–500 ms | Content at 120 ms, footer at 160 ms, once the panel is mostly in |
| Popover, Hover Card | Zoom 150 ms | Content 40 ms behind, 200 ms |
| Checkbox, Radio | Fill and border, 150 ms | The tick or dot pops in from 60% scale, 160 ms (never from zero) |

**Kept still, on purpose:** menu, select and ⌘K items, and tooltips. They're opened constantly and steered by keyboard, so their content has to be there at once.

**Reduced motion:** the step becomes a plain fade; nothing rises, blurs or scales.

Verified by clicking through each component and reading its running animations; every overlay still closes and unmounts.

## 10. State changes, answered in place

`src/states.css` and `src/feedback.tsx`. The control that was used shows the result where the user is already looking: no toast, no extra row, no new layer. Toasts stay for things that happen away from the pointer, such as a background export finishing. The docs no longer use them for their own actions.

### The one swap, after Sonner

Every state change uses the motion of the copy button on sonner.emilkowal.ski, measured frame by frame in the browser:

1. The old glyph shrinks to 50% and fades out: 150 ms, strong ease-out.
2. Only then does the new glyph grow in from 50% and fade up: 150 ms, same curve. The two never overlap, so there is never a moment with two icons on top of each other.
3. It holds for 2 s, then swaps back the same way.

That is all. The button doesn't change colour, nothing draws, nothing blurs, no bubble appears beside it. The subtlety is the point: a copy is something you do many times a day, and a tick that quietly replaces the icon is enough to say it worked. Text labels ("Copy page" → "Copied") use the same timing but only fade: scaling a word to half size reads as a glitch, not a swap.

It is built from four tokens: `--state-out` (150 ms), `--state-in` (150 ms, delayed by `--state-out`), `--state-ease` (`cubic-bezier(0.23, 1, 0.32, 1)`) and `--state-scale` (0.5). Swaps are CSS transitions, so a second click mid-swap retargets from where it is instead of restarting.

| Control | Before | Now |
| --- | --- | --- |
| Copy page, copy command, every code block | Toast, or a silent icon swap | The copy glyph swaps to a check; the label, if any, fades to "Copied" |
| Save (Settings → General, Notifications), Save profile | Button went disabled, or a status line | "Save" swaps to a check and "Saved" in the button itself |
| Download invoice | Nothing visible | The download glyph swaps to a check |
| Add (New key) | Nothing until the list changed | Three states in the button. The plus turns 90° as it leaves, a spinner reads "Adding…", then a check turns in from -45° with "Key added" while a green ring spreads 6 px from the button edge and fades (520 ms, once). Hovering turns the plus a quarter turn first |
| Remove (Remove member) | Nothing visible | A trash glyph with a separate lid: the lid flips open on its right hinge (200 ms, strong ease-out), a sheet drops in on the in-out curve, the lid shuts, the bin fills red with its ribs knocked out in white, a 2 px shake settles it (250 ms), then the Sonner swap to "Removed". 950 ms in all: rare and destructive, so it earns the length. Hovering lifts the lid a little. Reduced motion keeps only the colour change |
| Library copy buttons (message actions) | Icon snapped | The check grows in from 50% |
| Checkbox, radio, select, combobox and menu check marks | Appeared | Grow in from 50%, 150 ms |
| Agent steps, done or failed | Icon swapped | The new mark grows in from 50% |
| Toggle, Toggle Group, `aria-pressed` | Fill snapped on | Fill and colour fade, 150 ms. The glyph doesn't change, so nothing scales |
| Switch | Thumb slid | The thumb squishes 4 px wider while pressed |
| Slider | Static thumb | The thumb grows 15% and gets a halo while held; dragging stays 1:1 |
| Select and combobox | Static chevron | The chevron turns over while the list is open, 200 ms |
| Progress | Jumped to new value | Glides there, 500 ms |
| Invalid field | Red ring | The ring, and the error message fading in. No shake |
| Avatar, memory rows, block outcomes, waitlist success, decision summary | Snapped | Fade in, 240 ms |
| Keyboard shortcuts | Nothing: the palette just appeared | The key cap fills with the focus colour and dips to 92% the instant it fires, then fades back over 300 ms. What the shortcut opens still appears instantly |
| Theme button | — | Sun, moon and book swap the same way: out to 50%, then in from 50% |

Rules:

- **The button keeps its width.** Idle and done content sit in one grid cell, so "Copy page" and "Copied" never reflow the header.
- **No colour for success.** The check says it. Colour is kept for failure: if the clipboard refuses, the glyph turns red, and the screen-reader line says "Couldn't copy".
- **Clicking again holds, it doesn't replay.** A second copy during the 2 s restarts the timer without re-running the swap.
- **Screen readers hear it.** Every done state has a visually hidden `role="status"` line ("Copied", "Saved", "Download started").
- **Shortcuts stay instant.** The flash lives on the key cap, never on what the shortcut opens.
- **Reduced motion:** `--state-scale` becomes 1, so every swap is the same two-step crossfade with no scaling. Reading uses the full motion, like Light and Dark.

## 11. Page transitions

`shell/transition/page-transition.ts` and `styles/docs/page-transition.css`. Moving between docs pages happens tens of times a session, so by Emil's frequency rule the motion has to be close to invisible: it should stop the page from teleporting, not put on a show.

| | What happens |
| --- | --- |
| What moves | Only the page content and the "On this page" column. The header and sidebar never move; the sidebar's active item simply changes |
| Old page | Fades out in 120 ms on the strong ease-out. It leaves faster than the new one arrives, so the two barely overlap |
| New page | Fades in over 240 ms, rising 6 px through a 2 px blur, the same step as child content. The blur hides the moment both pages are on screen |
| Previous and next (pager, header arrows) | Directional: the new page comes 12 px from the side you're heading to, the old one leaves 8 px the other way, so "next" feels like turning forward |
| "On this page" | Fades in 40 ms after the content, so the content leads |
| Lazy pages | The switch waits for the page's code (at most 400 ms; links prefetch on hover, so it's usually ready already), then snapshots. The new page never arrives blank |
| Keyboard, back and forward, reduced motion, mid theme switch | Instant. Emil's rule: never animate keyboard-initiated actions |
| Clicked again mid-switch | The running switch is cut and the newest page wins |

Built on the View Transitions API: `view-transition-name` is set on the content and aside only while `data-page-switching` is on `<html>`, so the theme switch, which animates the whole root, is untouched.

## 12. The seven practical animation tips, in the packages

Source: emilkowal.ski/ui/7-practical-animation-tips. Everything above lived in the docs site's CSS; this pass puts the article's rules into `@locusgraph/tokens` and `@locusgraph/components` themselves, so every app that uses the packages gets them.

| Tip | Where it stood | What changed |
| --- | --- | --- |
| 1. Scale buttons on press | No press feedback in the components | `Button` and `Toggle` scale to 0.97 while pressed (`active:not-disabled:scale-[0.97]`, 150 ms ease-out) |
| 2. Never from scale(0) | `ThemeToggle` grew its sun and moon from 0 | They now swap between 50% and 100%, with opacity and a 2 px blur. Every overlay already starts at 95% (navigation menu 90%) |
| 3. Don't delay subsequent tooltips | Tooltips opened with no delay at all, and every open animated | The first tooltip waits 400 ms; once one is open, the next opens at once (`instant-open`) with no animation. The `DocsShell` and `Sidebar` providers stopped forcing a zero delay. Entrance is 125 ms ease-out, the article's value |
| 4. The right easing | Tailwind's stock `ease-out` (weak), and overlays fell back to `ease`. The chat scroll button exited on an ease-in curve | `--ease-locus-out` is `cubic-bezier(0.23, 1, 0.32, 1)` and `--ease-locus-in-out` `cubic-bezier(0.77, 0, 0.175, 1)`, and every package uses the `ease-locus-*` classes, so Tailwind's own `ease-out` in an app is untouched. A new `ease-locus-drawer`. Every `*-content`, `*-overlay` and `*-viewport` animates on the strong ease-out by default. The scroll button exits on ease-out in 150 ms |
| 5. Origin-aware | Already right: every trigger-anchored overlay scales from its Radix origin variable; dialogs stay centred | No change needed |
| 6. Keep it fast | Sheet 500 ms in / 300 ms out on ease-in-out; navigation-menu chevron 300 ms | Sheet 350 ms in / 250 ms out on the drawer curve; chevron 200 ms. Kept on purpose: the 1 s fade of a newly created key's highlight (a fading marker, not motion) and the OTP caret blink |
| 7. Blur when nothing else works | — | The theme toggle's icon crossfade passes through 2 px of blur |

### Dropdowns

Dropdown Menu, Select, Combobox, Context Menu, Menubar and Navigation Menu, with their submenus:

| Tip | Change |
| --- | --- |
| Don't start from scale(0) | All start at 95%. Navigation Menu's panel started at 90%; now 95% like the rest |
| Origin-aware | Select now opens as a dropdown by default (`position="popper"`, 6 px below the trigger, aligned to its start), so it grows out of the trigger like every other menu. Radix only gives Select a transform origin in popper mode; the old item-aligned default covered the trigger and scaled from its own centre. `position="item-aligned"` is still available. The 8 px slide that ran on top of the scale is gone, so a menu grows out of its trigger instead of drifting toward it. Navigation Menu used `origin-top-center`, which isn't a Tailwind v4 class, so it scaled from its centre; now `origin-top`. Its panel-to-panel slide drops from 13rem to 2rem |
| Right easing, keep it fast | Open 150 ms, close 100 ms, both on the strong ease-out (from the token). Menubar menus had no exit at all and now close the same way. Combobox stays at 100 ms |
| Scale on press | Select, Menubar and Navigation Menu triggers scale to 0.97 while pressed, like buttons (Dropdown and Context Menu triggers are already Buttons) |
| Fewer hover animations | Navigation Menu links dropped `transition-all`: the highlight lands at once, as menu items already did |

## 13. One line, one glint

`styles/hover/line-motion.css`. Every line that appears on hover or selection now moves like the link button's underline, and every text link gets the buttons' band of light, passing through the letters instead of across a surface.

| Where | Line | Glint |
| --- | --- | --- |
| Link buttons, link badges | Draws in from the left of the text in 200 ms, leaves through the right in 150 ms | Yes |
| Prose links, links in field, item, empty and marker text | A soft resting line stays; the ink line draws over it the same way | Yes |
| Text links in the docs (landing, footer, home, 404) | `line-link` class: the same draw | Yes |
| Ghost buttons with a label | No line: the Sand 3 fill arrives as before and the glint crosses the label once (`styles/hover/ghost-glint.css`). Icon-only ghost buttons keep their disc, and buttons that swap their content (copy, save, add, remove) are left out so the hidden layer never shows through | Yes |
| Accordion | The label's underline draws instead of gliding up (40% ink). The row itself never sweeps | No |
| Nav Tabs | The hover preview line draws from the left at 18% ink; the current page's line draws in when it becomes current | No |
| Line Tabs | The active line draws in from the left in 200 ms while the old one leaves through the right in 150 ms | No |

**The glint:** the text is painted by a gradient clipped to the letters (`background-clip: text`): solid ink with a band mixed 70% toward the page in the middle. On hover the band crosses the word once, left to right, in 700 ms on the strong ease-out, the same length as the button sweep. At rest the letters keep their normal fill, so nothing changes until the pointer arrives. Code inside a link keeps its own fill.

**Reduced motion:** lines appear and leave without travelling, and the glint is off.

### On This Page rail: hover and time left

- **Hovering a bar** widens it 50% and darkens it to 30% ink (150 ms), and the caption previews that section's title in muted ink with the usual 4 px roll. Leaving rolls back to the section you are in. Keyboard focus does the same.
- **Time left:** under the title, "3 min left" counts down as you read (230 words a minute over the article). Each change rolls like the title: the old number lifts out, the new one rises in, 200 ms. A small clock sits before it: its hand sweeps once around the dial across the whole article, following the scroll (120 ms linear, like the bars), and each time the minute changes the clock ticks: it turns back 12° and settles from 80% scale in 240 ms on the strong ease-out. Reduced motion keeps the hand in place of the tick. `showReadingTime={false}` turns it off.

## 14. Button Group, by the icon principles

`styles/actions/button-group.css` and `demos/action/button-group/`.

| Part | Before | Now |
| --- | --- | --- |
| Joined segments | Each segment shrank to 97% on press, opening gaps at the seams | Segments stay full size so the seams stay closed. Press shows as a fill (outline segments take Sand 3, filled segments dim 8%) and the glyph still dips to 90%. A hovered segment rises above its neighbours so its ring is never cut |
| Playground | Three static buttons | A real choice: the picked period fills (`aria-pressed`, 150 ms) |
| Split button | A chevron that did nothing | Opens a menu. The chevron dips 1 px on hover and turns over while the menu is open |
| Seat stepper | Static text | The count rolls up or down 4 px with each step (150 ms on the strong ease-out); the ends disable |
| With input | Plain icons | Copy uses the one swap. Rotate turns 45° on hover, spins once on the in-out curve while the key rotates (700 ms), then swaps to a check and the new key appears in the field |
| Nested | Text only | Export's arrow leans down on hover, then swaps to a check and "Exported" |
| Pager (new) | — | Arrows lean the way they go; the page number rolls in that direction |

`data-icon-motion` names a stock icon's motion: `disclose`, `turn`, `lean-left`, `lean-right`, `lean-up`, `lean-down`. The rules match Buttons and Radix triggers that render a Button (`asChild` swaps the trigger's `data-slot`, so they also match on `data-size`). Reduced motion keeps the chevron's open state and drops leaning, turning and spinning.
