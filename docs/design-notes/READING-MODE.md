# Reading mode

A third theme for Locus Design, next to Light and Dark, after the Kindle. It is built for long reading: warm paper, brown-black ink, a reading serif, and motion that never pulls the eye. Its calm motion comes with the theme: there's no separate motion setting.

Code: `src/reading.css` (palette, type, calm motion), `src/theme.ts` (theme state; motion follows it), `src/ThemeToggle.tsx` (the header button), `index.html` (applied before first paint).

## 1. What the Kindle gets right

| Kindle trait | Why it's easy on the eyes | What Locus takes |
| --- | --- | --- |
| Sepia page, not white | A white page is the brightest thing in the room. Paper tones cut glare and blue light without going dark | A `#f4ecd8` page, a step deeper than the Kindle's `#fbf0d9` because a backlit LCD is brighter than e-ink |
| Ink is dark brown, not black | Black on white is 19:1; at that contrast letters "vibrate" over long reading. Brown on sepia sits near 11:1: still crisp, not harsh | `#3b3025` body ink, 10.9:1 on the page |
| One serif for reading | Serifs guide the eye along the line in long text | Literata for running text: designed for Google Play Books, free, variable, with an optical-size axis |
| Generous line height and margins | Fewer line-skip errors, less crowding | 17 px text on a 1.75 line, a 66-character measure, wider paragraph spacing |
| No animation: e-ink page turns are instant | Nothing moves at the edge of vision while you read | Calm motion: fades only, nothing travels |
| No colour except highlights | Colour pulls attention; on a reader nothing competes with the text | One accent, sepia-brown. Status colours are earth tones: olive, brick, ochre |
| Highlights are a soft yellow | Marking text shouldn't shout | `--emil-mark: #e8cf96` for selection and search matches |

## 2. Colour

Every colour is warm. There is no pure white, pure black, or saturated blue anywhere in the theme.

| Token | Value | Contrast on page | Role |
| --- | --- | --- | --- |
| `--locus-background` | `#f4ecd8` | — | The page |
| `--locus-surface` | `#f8f2e3` | — | Cards: one sheet lighter than the page |
| `--locus-popover` | `#faf5e9` | — | Menus and dialogs: the lightest paper |
| `--locus-muted` | `#ebe1c9` | — | Hover and active rows |
| `--locus-foreground` | `#3b3025` | 10.9:1 | Ink |
| `--locus-muted-foreground` | `#66563f` | 6.0:1 | Secondary text |
| `--locus-faint` | `#7a6850` | 4.55:1 | Meta text, the AA floor |
| `--locus-interactive` | `#8a4b1f` | 5.7:1 | Links: sienna, reads as ink rather than as a UI blue |
| `--locus-btn` / primary | `#4a3b2b` / `#f8f2e3` text | 9.6:1 | Primary action: ink on paper, flat |
| `--locus-good` | `#55702c` | 4.8:1 | Olive success |
| `--locus-destructive` | `#9c3b26` | 5.8:1 | Brick |
| `--locus-warn` | `#8a5800` | — | Ochre |
| `--emil-focus` | `#8a5a2b` | — | Focus ring: visible, not electric |
| `--emil-mark` | `#e8cf96` | — | Highlighter: selection and matched text |

Contrast was measured in the browser against the rendered page colour.

Decisions:

- **Cards are lighter than the page, not darker.** A lighter sheet reads as paper laid on paper. A darker card on sepia reads as a stain.
- **Borders and shadows are brown.** A grey shadow on sepia looks dirty. Every ring is `rgb(92 70 38 / 0.14)` and every drop shadow uses the same brown.
- **No glass.** Translucent controls with backdrop blur make you read through a layer. In Reading, the glass pills are opaque paper.
- **No gloss on buttons.** The primary button's blue gradient and highlight are replaced by a flat warm brown, and the destructive button by flat brick. A lit gradient is the most eye-catching thing on a page; on a reading page it shouldn't be.
- **Code stays coloured, at half strength.** Shiki's GitHub-light token colours are mixed 55% into the sepia ink, so syntax is still readable but nothing is saturated red or blue.
- **Images sit a touch warm and dim** (`sepia(0.12) brightness(0.97)`), like print, so a white screenshot isn't a light box in the page.
- **Dot grids fade back.** The preview canvas's dots drop to 10% brown, so the component is what you see.

## 3. Type

| | Light / Dark | Reading |
| --- | --- | --- |
| Running text | Inter, 14 px, 1.65, secondary grey | Literata, 17 px, 1.75, full ink |
| Lead paragraph | Inter, 16 px | Literata, 19 px, 1.65 |
| Measure | 65ch | 66ch |
| Figures | Lining | Old-style (`onum`), which sit inside a line of text |
| Hyphenation | Off | `hyphens: auto` and `text-wrap: pretty`, so lines are even and rivers rare |
| Headings, nav, buttons, labels, tables, code | Inter / Plex Mono | Unchanged |

Decisions:

- **Serif for reading, sans for chrome.** Running text is what you read for minutes at a time; the interface is what you scan in a second. Keeping the chrome in Inter means components look the same in every theme. Previews, tables and headings never change family.
- **Running text goes to full ink.** In Light, paragraphs use the secondary grey, which works for 14 px on white. On a softer page with a larger serif, full ink gives words more weight while the page does the softening.
- **Only paragraphs, list items, quotes and the lead change.** The prose container also wraps live previews, so the rule targets `.docs-prose > p`, list items and blockquotes, never the container.

## 4. Calm motion

Reading moves calmly; Light and Dark keep the full motion language. Motion is part of the theme, not a setting: switching to Reading is all it takes.

| | Light and Dark | Reading |
| --- | --- | --- |
| Feels like | The full Emil language | A quiet room |
| Curve | `cubic-bezier(0.23, 1, 0.32, 1)`, a strong ease-out | `ease`, soft at both ends |
| Duration | 150–280 ms | 220–420 ms |
| Hover | Fill, ring lift, light sweep on buttons | Colour only, a little slower |
| Press | Scale to 97% | None: the colour change is the feedback |
| Overlays | Zoom from 95% plus a fade | Fade in place, 240 ms |
| Sheets and drawers | Slide on the drawer curve | Slide, 420 ms, softer: where they come from is the point |
| Child content | Rises 4 px through a 2 px blur, staggered | Fades only, staggered |
| Done states (copy, save) | Label turns over with blur, check draws, bubble slides in | Crossfade; the check and bubble fade |
| Marks (tick, radio, toggles) | Draw or pop | Fade |
| Errors | Field shakes once | No shake: the red ring and message say it |
| Loaders | Normal speed | Slower, steadier; skeletons hold still |
| Theme switch | Rack-focus dissolve between Light and Dark, 720 ms | Slow crossfade into or out of Reading, 420 ms, like dimming a lamp |

Decisions:

- **Calm keeps every fade.** Removing motion entirely makes things pop, and popping is its own kind of jolt. Calm takes away travel (slide, scale, rise, blur, sweep, shake), not change.
- **Calm uses a soft curve, not the strong ease-out.** The strong ease-out is right when something answers a click: it moves at once. In a reading context most changes aren't answers to a click, and a soft start is easier to watch.
- **Sheets keep their slide.** A sheet that fades in the middle of the screen loses the "it came from the right" cue. The slide is kept, slower and softer.
- **No motion setting.** One button picks the theme, and the theme brings its motion. A second control for motion would add a choice most readers never need.
- **Keyboard switches stay instant**, as before.
- **Reduced motion still applies.** The OS setting works on top of either theme.

How it's built: every motion rule in the docs reads a few tokens (`--ease-out`, `--child-rise`, `--child-blur`, `--state-shift`, `--state-blur`, `--hover-ink`, `--hover-lift`). Calm is a short list of overrides on `:root[data-motion="calm"]`, which `src/theme.ts` sets whenever the theme is Reading, not a second stylesheet. It also neutralises tw-animate's enter and exit scale and translate on overlay content.

## 5. The theme button

One button in the header, no menu. Each click steps to the next theme: **Light → Dark → Reading → Light**. It shows the current theme: the sun, moon and book share one 16 px box and turn over into each other. Its label and tooltip name the theme the next click switches to. The theme is applied by an inline script in `index.html` before first paint, so a Reading page never flashes white, and the browser's `theme-color` follows it.

## 6. What we didn't do

- **No dark sepia (a "night" Kindle).** Dark already exists; a fourth theme would split the palette work for little gain.
- **No font-size control.** Browser zoom does this well, and the layout already reflows.
- **No page-turn pagination.** Docs are scrolled, and paginating them would fight the in-page navigation.
- **Status colours aren't desaturated past AA.** Olive, brick and ochre stay legible as success, error and warning.
