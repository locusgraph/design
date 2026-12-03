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
| Lift | Icon buttons (every variant) | The glyph grows 8%. Ghost icon buttons swell a Sand 3 disc in from 85% instead of snapping a fill on | 200 ms |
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

| Control | Before | Now | Timing |
| --- | --- | --- | --- |
| Copy page | Toast "Page copied as Markdown" | The copy glyph turns over into a check that draws itself, the label reads "Copied", the pill takes the green ink and ring, then it settles back | Swap 200 ms with 4 px and 2 px blur; check draws 320 ms; held 1.6 s |
| Copy (icon-only): home commands, every code block | Toast, or a silent icon swap | Same check, success ink, and a small "Copied" bubble beside the button that slides in, holds and fades by itself. Message actions already show their label in a tooltip, so there the check pops in green without a bubble | Bubble: one 1.6 s keyframe track, in over about 190 ms, out over about 350 ms |
| Save (Settings → General, Notifications) | Button just went disabled | "Save" turns over to a drawn check and "Saved", and the primary button washes green underneath (a layer fades in, so there's no colour snap). It rests disabled afterwards | 200 ms swap, 1.6 s hold |
| Save profile | Spinner, then a status line | Spinner, then the button itself turns to a check and "Saved" (the status line stays for screen readers and context) | Same |
| Download invoice | Nothing visible | The download glyph turns into a check, and a "Download started" bubble appears | Same |
| Checkbox | Tick popped in | The tick draws left to right | 240 ms |
| Radio, select, combobox and menu check marks | Appeared | Pop in from 60% | 180 ms |
| Toggle, Toggle Group, feedback thumbs, memory rows (`aria-pressed`) | Fill snapped on | The glyph settles (88% → 104% → 100%) and the fill fades | 260 ms |
| Switch | Thumb slid | The thumb squishes 4 px wider while pressed, stretching toward where it'll go | 150 ms |
| Slider | Static thumb | The thumb grows 15% and gets a halo while held; dragging stays 1:1 | 150 ms |
| Select and combobox | Static chevron | The chevron turns over while the list is open | 200 ms |
| Progress | Jumped to new value | Glides there | 500 ms |
| Invalid field | Red ring | The field you're in shakes once, 4 px, and its error message rises in. Fields that load invalid stay still | 320 ms |
| Agent steps | Icon swapped | A finished step's mark pops; a failed one shakes once | 220 / 320 ms |
| Avatar, memory rows, block outcomes, waitlist success, decision summary | Snapped | Fade in | 240 ms |
| Keyboard shortcuts (⌘K and any shortcut shown in a `Kbd`, `KbdGroup`, or a menu or command shortcut) | Nothing: the palette just appeared | The key cap that advertises the shortcut fills with the focus blue and dips to 92% the instant it fires, then fades back. The search pill rings up with it. What the shortcut opens still appears instantly: the flash is feedback on the cap, never a delay | Press 0 ms; release 300 ms colour, 200 ms scale |

Rules:

- **The button keeps its width.** Idle and done content sit in one grid cell, so "Copy page" and "Copied" never reflow the header.
- **The confirmation isn't greyed out.** A Save button that has nothing left to save would be disabled, but while it says "Saved" it uses `aria-disabled` instead, so the green shows at full strength.
- **Clicking again holds, it doesn't replay.** A second copy during the 1.6 s restarts the timer without re-running the entrance.
- **Screen readers hear it.** Every done state has a visually hidden `role="status"` line ("Copied", "Saved", "Download started").
- **Failures show in the same place.** If the clipboard refuses, the button goes red and the bubble says "Couldn't copy".
- **Shortcuts stay instant.** Emil's rule is that keyboard actions don't animate what they open. The flash lives on the key cap, which is otherwise static, so it confirms the press without slowing the palette. It uses transitions, so pressing twice restarts from where the cap is.
- **Reduced motion:** swaps become crossfades, marks fade instead of drawing or popping, nothing shakes or squishes, and key caps change colour without dipping.
