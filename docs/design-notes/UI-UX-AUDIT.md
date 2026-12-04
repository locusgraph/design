# Locus Design: UI/UX audit

**Scope:** all 132 pages and 301 live component previews of the local docs clone (`http://localhost:5183`), built on `@locusgraph/components` 0.8, `blocks` 0.10, `loop` 0.8, `marketing` 0.1 and `brand` 0.4.
**Lens:** Emil Kowalski's design-engineering principles: motion purpose, easing, duration, origin, press feedback, interruptibility, reduced motion, hit areas and touch.
**Date:** 3 December 2026

---

## Resolution status (3 December 2026)

Every item is now handled in this repo. The Locus packages are dependencies, so library items are fixed at app level in `src/locus-overrides.css`, using each component's `data-slot` attributes. They should also go upstream into `@locusgraph/components`.

| # | Status | How |
| --- | --- | --- |
| D1–D4 | Fixed | During the audit (see section 1) |
| D5 | Fixed | Unique heading ids: Skeletons now has `usage` and `usage-2` |
| D6 | Fixed | Page header stacks below `sm`; titles stay on one line at 390 px |
| D7 | Fixed | ⌘K palette: no enter/exit animation, verified with `getAnimations()` |
| D8 (new) | Fixed | The Select example mapped `roles` as `{ value, label }` but got plain strings: blank items and a duplicate-key warning. The page now has its own data |
| D9 (new) | Fixed | The Toaster "All kinds" example had no data (`examples is not defined`). A short-wait sweep missed it; the page now has its own data, and a re-run with 1.2 s per page finds no preview errors |
| M1 | Fixed | Under `prefers-reduced-motion`, every `[data-state]` / `[data-motion]` element drops zoom, slide and rotate and keeps its fade; Sheet gets a 150 ms fade; Accordion content doesn't animate |
| M2 | Fixed | Navigation Menu viewport: `transform-origin: top center`, enters from 95% like it exits; chevron 200 ms strong ease-out |
| M3 | Fixed | `TooltipProvider delayDuration={400}` inside the shell; Radix opens neighbours instantly for 300 ms |
| M4 | Fixed | Locus ThemeToggle icons swap at 60% scale and 0 opacity, 200 ms, rotate/scale/opacity only. The docs header uses its own toggle (`src/ThemeToggle.tsx`) |
| M5 | Fixed | Named properties on Switch, Accordion trigger, Progress, Navigation Menu link, Sidebar rail |
| M6 | Partly fixed | Menu buttons no longer transition `width/height/padding`. The Sidebar container still transitions `width` (now on the strong ease-out): moving it to `transform` needs a change inside the package |
| Easing | Fixed | `--ease-locus-out: cubic-bezier(0.23, 1, 0.32, 1)` and `--ease-locus-in-out: cubic-bezier(0.77, 0, 0.175, 1)` site-wide; every floating overlay uses the strong ease-out |
| Sheet | Fixed | `cubic-bezier(0.32, 0.72, 0, 1)`, 400 ms open, 250 ms close |
| Dialog | Fixed | 200 ms open, 150 ms close (measured) |
| Popover | Fixed | Fades in from 95% at its trigger origin |
| A1 | Fixed | `scale(0.97)` on `:active` for Button, Toggle and Tabs trigger (not when disabled, and not under reduced motion) |
| A2 | Fixed | Checkbox, Radio and Slider thumb: an invisible `::after` makes a 24 px target |
| A3 | Fixed | Switch: a 30 px tall target |
| A4 | Fixed | Bare tooltip triggers, Cite, Approval inline buttons, Footer and Navbar links get a larger invisible target; the whole Inbox row opens the item, and its other controls sit above it |
| L1 | Fixed | Nav Tabs scroll horizontally with snap points (463 px of tabs in a 254 px row at 390 px; page overflow 0) |
| L2 | Fixed | Below `sm` the Carousel buttons sit inside the frame |
| L3 | Not changed in app | Radix unmounts closed Accordion content, so a `grid-template-rows` transition needs `forceMount` inside the package. Under reduced motion the keyframes are now off |

Verified after the changes: `tsc -b` is clean; all 135 routes load with 301 previews, no preview errors and no horizontal overflow at desktop; at 390 px, Nav Tabs, Carousel, Radio Group, Home, Footer and Inbox don't overflow.

---

## How this was checked

| Pass | What was measured | Coverage |
| --- | --- | --- |
| Static CSS | The compiled stylesheet (235 KB) was searched for `transition: all`, durations, easing curves, keyframes, `scale(0)`, `:active` rules, reduced-motion and hover media queries. Each hit was traced back to its component file in `node_modules/@locusgraph/*/dist`. | Every class the site ships |
| Runtime scan | On every page, inside every preview: interactive hit areas, accessible names, preview overflow, text contrast (WCAG AA, effective background) and console errors. | 132 pages, 301 previews |
| Dark mode | The contrast scan was repeated with the `.dark` theme. | 132 pages |
| Mobile | Every page was loaded in a 390 × 844 frame and checked for horizontal overflow. | 133 routes |
| Overlays | Dialog, Alert Dialog, Sheet, Drawer, Popover, Dropdown Menu and Select were opened, and their real animation name, duration, easing and `transform-origin` were read. | 7 overlay families |
| Visual | Spot screenshots: hero, email, turn, colors, inbox and mobile header. | Representative set |

**Results at a glance**

| Area | Bugs | Improvements |
| --- | --- | --- |
| Docs site (this clone) | 7 (5 fixed during the audit) | 2 |
| Component library: motion | 6 | 7 |
| Component library: interaction and accessibility | 4 | 3 |
| Component library: layout and mobile | 2 | 1 |

Severity: **High** means users see something broken or can't use it. **Medium** means it's noticeably wrong or degrades the experience. **Low** means polish.

---

## 1. Docs site bugs (this clone)

These come from the local clone, not the Locus packages.

| # | Severity | Bug | Evidence | Status |
| --- | --- | --- | --- | --- |
| D1 | High | Docs prose styles (`.docs-prose a`, `li`, `ul`, `strong`, `code`) leaked into live previews. Primary link-buttons such as Hero "Start free", Usage "Upgrade to Pro / Buy credits" and Billing Page "Upgrade to Pro" rendered near-black text on a near-black pill. | Contrast 1.12:1; the computed color was `rgb(9,9,11)` on `rgb(24,24,27)` | **Fixed**: the rules now skip `[data-slot=example-preview]` and only target top-level prose lists |
| D2 | High | The Radio Group demos used a shared `plans` fixture without `value`/`detail`, so every radio got `id="plan-undefined"`, labels didn't link and the plan cards were blank. | 4 radios with no accessible name and `value="on"` | **Fixed**: the page now has its own data (Starter / Team / Scale) |
| D3 | Medium | The Home page overflowed horizontally by 160 px on a 390 px phone. Grid children had `min-width: auto`, so the hero, command line and "How it fits" rows pushed the page wide. | Mobile scan: `page+160` | **Fixed**: `[&>*]:min-w-0` on the grids, and the hero heading scales `text-4xl → 5xl → 6xl` |
| D4 | Medium | API tables in the docs overflowed the page on mobile (Breadcrumb +26 px, Testimonials +29 px, and others). | The `table-head` right edge reached 624 px in a 390 px frame | **Fixed**: the table wrapper now scrolls (`overflow-x-auto`) |
| D5 | Low | The Skeletons page has two headings that slug to `usage` (`## Usage` and `### Usage`). This causes a React duplicate-key warning, and "On this page → Usage" in Examples jumps to the top section. | Console: *Encountered two children with the same key… usage* | **Fixed**: repeated slugs get `-2`, `-3` in both `outline()` and the heading renderer (`src/DocBody.tsx`) |
| D6 | Low | On mobile, the page title wraps word by word ("Radio / Group") because Copy page, ← and → sit beside it on one row. | Screenshot at 390 px | **Fixed**: the actions stack under the title below `sm` (`src/App.tsx`) |
| D7 | Low | The ⌘K search palette animates open (the Dialog zoom-in, 200 ms). Command palettes are opened by keyboard many times a day. | Uses `CommandDialog` → `DialogContent` | **Fixed**: the palette and its overlay open and close with no animation (`src/locus-overrides.css`) |

---

## 2. Component library: motion

### Bugs

| # | Severity | Component | Bug | Evidence |
| --- | --- | --- | --- | --- |
| M1 | Medium | **All overlays** (Dialog, Alert Dialog, Sheet, Popover, Dropdown, Select, Hover Card, Tooltip, Navigation Menu), Accordion | Enter and exit animations ignore `prefers-reduced-motion`. The CSS has only 12 reduced-motion rules, and they cover the shimmer, `locus-*` keyframes and Loop's `motion-safe:` classes. Users who ask for reduced motion still get a 500 ms sliding Sheet, zooming dialogs and 52-unit sliding Navigation Menu panels. | `animate-in`/`animate-out` (tw-animate) are used unguarded in `overlay/*.js`, `navigation-menu.js` and `accordion.js` |
| M2 | Medium | Navigation Menu | The viewport uses `origin-top-center`, which isn't a Tailwind utility, so no CSS is generated (0 rules) and the panel zooms from its **centre** instead of from under the trigger. Enter is `zoom-in-90` but exit is `zoom-out-95`, so the panel grows more than it shrinks. | `navigation/navigation-menu.js` (viewport class) |
| M3 | Medium | Tooltip | `TooltipProvider` defaults to `delayDuration: 0`, so tooltips fire on every cursor pass across a toolbar or icon row, which feels noisy and accidental. | `overlay/tooltip.js`: `delayDuration = t1 === undefined ? 0 : t1` |
| M4 | Low | Theme Toggle | The sun and moon icons swap through `scale-0` with `transition-all`. Icons appear from nothing, and `all` also animates color and size changes. | `shell/theme-toggle.js` |
| M5 | Low | Switch, Accordion trigger, Progress, Navigation Menu link, Sidebar rail | These use `transition-all`. The browser animates every property that changes, including layout and color during theme switches. | `form/choice/switch.js`, `layout/accordion.js`, `display/status/progress.js`, `navigation/navigation-menu.js`, `layout/sidebar/sidebar.js` |
| M6 | Low | Sidebar menu button | Transitions `width, height, padding` (layout properties) when the sidebar collapses, so every frame triggers layout. The Sidebar container also transitions `left, right, width`. | `layout/sidebar/sidebar-menu.js`, `sidebar.js` |

### Measured overlay motion

| Overlay | Animation | Duration | Easing | Origin | Verdict |
| --- | --- | --- | --- | --- | --- |
| Dialog | fade + zoom 95 | 200 ms (enter and exit) | `ease` | centre | Origin right for a modal; easing weak; exit should be faster |
| Alert Dialog | fade + zoom 95 | 200 ms | `ease` | centre | Same as Dialog |
| Sheet | slide | **500 ms** open / 300 ms close | `cubic-bezier(.4,0,.2,1)` (Tailwind ease-in-out) | n/a | Slow, with a weak curve; doesn't match Drawer |
| Drawer (Vaul) | slide | 500 ms | `cubic-bezier(.32,.72,0,1)` | n/a | Good: the iOS drawer curve |
| Popover | fade only | 150 ms | `ease` | trigger (`--radix-…-transform-origin`) | Origin is wired up but there's no scale, so it isn't used |
| Dropdown Menu | fade + zoom 95 + 2-unit slide | 150 ms | `ease` | trigger | Good shape; easing could be stronger |
| Select | fade + zoom 95 + slide | 150 ms | `ease` | trigger | Good shape; easing could be stronger |

### Fixes

| Before | After | Why |
| --- | --- | --- |
| `--ease-out: cubic-bezier(0, 0, .2, 1)` (Tailwind default) and `ease` on every overlay | `--ease-locus-out: cubic-bezier(0.23, 1, 0.32, 1)`; set `--tw-ease: var(--ease-locus-out)` on overlay content | Built-in curves are too soft; a strong ease-out gives instant feedback on open |
| Sheet `duration-500` open / `duration-300` close, `ease-in-out` | `cubic-bezier(0.32, 0.72, 0, 1)`, 400 ms open / 250 ms close | Same curve and feel as Drawer; the exit is faster than the entry |
| Dialog exit `zoom-out-95` at 200 ms | Exit at 150 ms; keep the 200 ms entry | The system responding (closing) should be snappier than opening |
| Navigation Menu viewport `origin-top-center` | `origin-top` (or `origin-[top_center]`) | The class didn't exist, so the panel scaled from its middle instead of growing out of the trigger |
| Navigation Menu `zoom-in-90` / `zoom-out-95` | `zoom-in-95` / `zoom-out-95` | Symmetric scale; nothing should grow from 90% for a menu |
| Popover `fade-in-0` only | `fade-in-0 zoom-in-95` with the existing `origin-(--radix-popover-content-transform-origin)` | Consistent with Dropdown, Select and Hover Card; the origin only matters if something scales |
| `animate-in …` on overlays with no reduced-motion handling | `motion-reduce:animate-none` for slide and zoom, keeping a 150 ms `fade-in` | Reduced motion means gentler, not zero: keep the opacity and drop the movement |
| `TooltipProvider delayDuration={0}` | `delayDuration={400}` with Radix's default `skipDelayDuration` (300) | Delay the first tooltip to avoid accidental activation, then open neighbours instantly |
| Theme Toggle `scale-0 rotate-90 transition-all` | `scale-[0.6] opacity-0 rotate-90`, `transition-[transform,opacity] duration-200` | Never animate from scale(0); name the exact properties |
| `transition-all` on Switch, Accordion trigger, Progress, Navigation Menu link | `transition-[background-color,border-color]` (Switch), `transition-[color,text-decoration-color]` (Accordion), `transition-transform` (Progress), `transition-colors` (Navigation Menu link) | Animate only what changes; avoids surprise animation on theme or layout changes |
| Sidebar menu `transition-[width,height,padding]` | Animate the sidebar with `transform: translateX()` and clip the labels with `opacity` | Layout properties re-layout every frame; transform and opacity stay on the compositor |
| Navigation Menu chevron `duration-300` rotate | `duration-200 ease-out` | Small affordances should stay under 250 ms |

---

## 3. Component library: interaction and accessibility

### Bugs

| # | Severity | Component | Bug | Evidence |
| --- | --- | --- | --- | --- |
| A1 | Medium | Button (every variant), Toggle, Tabs trigger, Pagination, Badge links | No press feedback. The CSS has only 8 `:active` rules, and they belong to RuleGrid cells, Sidebar menu items and History rows (background only). Buttons give no sign that a press registered. | `action/button.js` base class: `transition-[color,background-color,border-color,box-shadow]`, with no `active:` |
| A2 | Medium | Checkbox, Radio Group item, Slider thumb | The hit area is the 16 px visual control (measured 17 × 17), below the WCAG 2.5.8 minimum of 24 × 24. A wrapping Label helps when one is used, but bare controls (for example the Args Editor checkbox) are hard to hit on touch. | Runtime scan: Checkbox, Radio, Label, Field, Args Editor, Inbox |
| A3 | Medium | Switch | 36 × 20 track, 20 px tall. | Runtime scan: Switch, Field, Hook Form, Settings Page |
| A4 | Low | Icon-only triggers (Tooltip example, Cite, Inbox row "open"), Approval inline button, Marketing Footer and Navbar links, Empty state link | Hit areas between 17 and 21 px tall (for example Inbox `inbox-open` 157 × 21, Approval button 56 × 17, Footer links 41 × 17, Navbar links 30–52 × 21). | Runtime scan |

### Fixes

| Before | After | Why |
| --- | --- | --- |
| Button base has no `:active` state | `transition-[color,background-color,border-color,box-shadow,transform] active:scale-[0.97]` with `duration-150 ease-out` | Instant confirmation that the press registered; scale applies to icon and text together |
| Checkbox / Radio `size-4` hit area | Keep the 16 px visual and add `relative after:absolute after:-inset-1 after:content-['']` (24 px target) | Bigger target without changing the look |
| Switch `h-5 w-9` | Same visual, with `after:-inset-y-1` to reach a 28 px target | Touch-friendly without redesigning the control |
| Footer and Navbar links `py-0` | `py-1.5` (or `min-h-6 inline-flex items-center`) | Marketing pages get the most mobile traffic |
| Inbox row "open" button 21 px tall | Make the whole row the target (`after:absolute after:inset-0` on the title button) | The row already looks clickable; Fitts' law favours the larger target |

---

## 4. Component library: layout and mobile

| # | Severity | Component | Bug | Evidence | Fix |
| --- | --- | --- | --- | --- | --- |
| L1 | Medium | Nav Tabs | At 390 px the tab row overflows its container by 63 px. The last tabs are cut off with no scroll affordance and no overflow menu. | Mobile scan: Nav Tabs example 1 +63 px, example 2 +21 px | `overflow-x-auto` with `scroll-snap-type: x`, plus the existing `locus-scroll-fade-e` edge fade to show there's more |
| L2 | Low | Carousel | Prev/Next buttons sit outside the slide box (`-left-12` / `-right-12`) and spill 9 px past their container on narrow screens. | Mobile scan: Carousel examples +9 px | Below `sm`, place the buttons inside the frame, or under it as a pair |
| L3 | Low (improvement) | Accordion | Height animates through `accordion-down/up` keyframes, which restart from zero when toggled quickly. | `layout/accordion.js` | Use `grid-template-rows: 0fr → 1fr` with a CSS transition, which can be interrupted |

---

## 5. What's already good

- **Focus:** every interactive component uses the shared `locus-focus-ring` (a 2 px `:focus-visible` outline at 70% interactive color with a 2 px offset). It's consistent and doesn't show on mouse clicks.
- **Hover:** Tailwind v4 wraps `hover:` in `@media (hover: hover)`, so touch taps don't leave hover states stuck.
- **Origin-aware menus:** Dropdown, Select, Context Menu, Menubar, Hover Card, Popover and Tooltip all use Radix's `--radix-…-transform-origin`.
- **Drawer** uses Vaul's `cubic-bezier(.32,.72,0,1)`, the right curve for a sheet you drag.
- **Loop** guards its motion with `motion-safe:` / `motion-reduce:` (Pulse, Thinking, Tool, Steps, Reply, Chat, Cite, Files, Context, Model Picker).
- **Contrast:** across all 301 previews, every text node passes WCAG AA in light and dark, apart from three intentional cases (the brand-tone Pulse glyph and the faded or recolored logos in the Logo Use "don't" grid).
- **No `scale(0)` entries** in any overlay (all use 90–95%), and every popover-type overlay runs at 150–200 ms. Only the two sheet-style panels run longer: Sheet at 500 ms, which is too slow with its curve, and Drawer at 500 ms, which suits a drag panel.
- **Runtime health:** no console errors on any page apart from the docs duplicate key (D5).

---

## 6. Suggested order of work

1. **M1, reduced motion for overlays:** one shared `motion-reduce:` pattern fixes 9 components.
2. **A1, press feedback on Button:** one class change, and it's felt everywhere.
3. **M2, Navigation Menu origin and scale:** a visible bug, and a two-class fix.
4. **M3, tooltip delay:** changes how every icon toolbar feels.
5. **Easing tokens and Sheet timing (Fixes table rows 1–3):** makes the system feel crisp and consistent.
6. **A2–A4, L1, hit areas and Nav Tabs on mobile.**
7. **M4–M6, L2, L3, `transition-all` clean-up and the remaining polish.**
8. Docs: D5–D7.

---

## Appendix: per-page runtime findings

| Page | Finding |
| --- | --- |
| /display/status/empty | Link 95 × 19 |
| /form/choice/checkbox, /form/label, /form/field/field | Checkbox 17 × 17; Switch 38 × 21 |
| /form/choice/radio-group | Radio 17 × 17 (labels fixed, D2) |
| /form/choice/slider | Thumb 17 × 17 |
| /form/choice/switch, /form/hook-form/form, /patterns/pages/settings-page | Switch 38 × 21 |
| /overlay/tooltip, /loop/memory/cite | Icon trigger 17 × 17 |
| /loop/approval/approval, /patterns/pages/chat-page | Inline button 56 × 17 |
| /loop/approval/args-editor | Checkbox 17 × 17 with no visible label |
| /loop/oversight/inbox | Row "open" buttons 130–161 × 21; checkbox 17 × 17 |
| /marketing/layout/footer | Links 35–41 × 17 |
| /marketing/layout/navbar | Links 30–52 × 21 |
| /navigation/nav-tabs | Overflows 63 px at 390 px (L1) |
| /display/media/carousel | Controls overflow 9 px at 390 px (L2) |
| /blocks/skeletons | Duplicate React key `usage` (D5) |
| /marketing/layout/hero, /blocks/usage, /patterns/pages/billing-page | Primary link-button unreadable, 1.12:1 (D1, fixed) |
| / (Home) | Page 160 px wider than a phone (D3, fixed) |

Hidden form inputs that Radix and cmdk add (1 × 1 px, `aria-hidden`) were flagged by the scan and left out as false positives.
