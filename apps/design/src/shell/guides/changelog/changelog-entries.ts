import { octoberEntries } from "./changelog-october";

export type ChangelogEntry = {
  id: string;
  date: string;
  title: string;
  packages: string[];
  changes: string[];
};

export const changelogEntries: ChangelogEntry[] = [
  {
    id: "2026-12-06-live-chart",
    date: "2026-12-06",
    title: "Live Chart and a header for every chart",
    packages: ["components 0.11.0"],
    changes: [
      "New LiveChart: a canvas chart for numbers that arrive while you watch. The line glides to each new value, the axis eases to fit and the newest point carries a tag with its value and direction. It draws several series and candles, has loading, empty and paused states, and LiveChartWindows and LiveChartSeriesToggle to switch the window and series. Rebuilt from Benji Taylor's Liveline (MIT).",
      "New ChartCard, ChartHeader and ChartChange: a title, a total, the change with its trend and an action such as a range switch above any chart. Pass valueKey to replay the value's entrance when it changes.",
      "WeekCalendar without a now prop now scrolls to the current time once the clock is read.",
      "Blocks 0.10.3, Loop 0.8.3, Marketing 0.1.3 and json-render 0.4.3 move their peer to components 0.11.0.",
    ],
  },
  {
    id: "2026-12-06-schedule-shell",
    date: "2026-12-06",
    title: "Week Calendar, Account Menu and an App Shell that moves",
    packages: ["components 0.10.0", "brand 0.5.0"],
    changes: [
      "New WeekCalendar: a week grid with hour lines, hatched off-hours, a now line, overlapping events side by side, a hover slot to create an event and details in a popover. New WeekAgenda shows the same week as a timeline by day.",
      "Without a now prop, both read the clock in the browser after hydration and move the now line every minute, so server and client render the same HTML.",
      "New AccountMenu with presence (Available, Away, Do not disturb, Appear offline) and PresenceDot. New HeaderDivider.",
      "AppSidebar holds the collapse control (⌘B) in its brand row; collapsed, the logo tile becomes the expand button. Nav items take a motion so each icon acts out its place on hover.",
      "Breaking: AppHeader no longer shows the sidebar trigger or the separator after it on desktop, only on mobile. Apps that use AppHeader without AppSidebar need their own collapse control.",
      "Brand adds LocusGraphMotion, the mark with live states: loading, processing, thinking, syncing, done and failed.",
      "Blocks 0.10.2, Loop 0.8.2, Marketing 0.1.2 and json-render 0.4.2 move their peer to components 0.10.0.",
    ],
  },
  {
    id: "2026-12-04-wiki-inbox",
    date: "2026-12-04",
    title: "Wiki, Notification and a livelier Activity Timeline",
    packages: ["tokens 0.7.0", "components 0.9.0"],
    changes: [
      "New Wiki, from @locusgraph/components/wiki: a block editor with headings, lists, to-dos, toggles, quotes, callouts, code, page links, videos and a page list. Type / for blocks, @ to mention someone and [[ to link a page; Markdown shortcuts and paste work, and blocks drag by their handle.",
      "Wiki pages come with a cover, an icon picker, an editable title and description, properties with a Verified date that turns amber after 60 days, three text sizes, full width and two-column sections.",
      "New Notification: a bell that tips on hover and rings once when something lands, and a center with Needs you, Updates and Done tabs, day groups, one inline action per row and empty states. Arrow keys move, Enter opens and E marks done.",
      "Archiving a notification opens the box lid, drops the item in, closes it and fills it green before the row collapses. The E shortcut stays instant.",
      "Activity Timeline rows tint on hover, show a focus ring from the keyboard, and open with the list rising in behind the session. The timeline snaps day by day and fades at its edges.",
      "Tokens add the bell ring, count pop and archive keyframes.",
    ],
  },
  {
    id: "2026-12-04-consistency",
    date: "2026-12-04",
    title: "One motion language from Display to Overlay",
    packages: ["tokens 0.7.0", "components 0.9.0"],
    changes: [
      "Toggle and Toggle Group read as grey until chosen. A single-choice group slides one fill between options, and Tabs now share that sliding fill.",
      "Checkbox and Radio Group light up when you hover the control or its label, ease their fill, dip when pressed, and grow their mark in from half size. Checkbox shows an invalid state.",
      "Switch dips when pressed. Menubar triggers tint instead of shrinking, and their hover waits for a mouse.",
      "The command palette opens and closes with no animation, because it is opened from the keyboard many times a day.",
      "With reduced motion on, overlays fade without scaling or sliding, and nothing shrinks when pressed.",
      "No transition-all is left in Accordion, Switch, Progress or the Sidebar rail, and the Tooltip arrow takes its radius from the scale.",
    ],
  },
  {
    id: "2026-12-04-light",
    date: "2026-12-04",
    title: "Cell Treemap, Window Light and calmer morphing keys",
    packages: ["components 0.9.0"],
    changes: [
      "New Cell Treemap: tiles sized by value, filled with lit cells that rise from the bottom when the data arrives. Tiles can be selected, and values roll as they change.",
      "New Window Light: a wall in the shade of blinds and a tree that follows the viewer's local time, from dawn to night. Hold the clock to play the day as a time-lapse.",
      "Quantity Stepper, Focus Timer, Create Group and Invite Field are drawn like a joined button group: one hairline pill, ghost keys and rules between them. Only the key that finishes the flow is filled.",
      "Their widths move together on the drawer curve, so a tray only grows or shrinks and never jitters. Contents fade in once their space opens, and rolling numbers move less, with less blur.",
      "cn knows rounded-pill, so a class like rounded-none now overrides a pill corner.",
    ],
  },
  {
    id: "2026-12-04-morph",
    date: "2026-12-04",
    title: "Keys that grow in place: Quantity Stepper, Create Group and more",
    packages: ["tokens 0.7.0", "components 0.9.0"],
    changes: [
      "New Quantity Stepper, Invite Field, Focus Timer and Create Group: one key opens into the controls for a short task and folds back when it is done.",
      "New Status Pill: idle, working, done and failed in one pill, with a retry key that grows out beside it.",
      "Select has a pill variant that opens out of its trigger, with an optional label inside the trigger.",
      "Success is a check with no colour and failure a red glyph and word, as the principles ask.",
      "Tokens add the morph and stagger utilities; content follows its parent rising 4 px out of a 2 px blur.",
    ],
  },
  {
    id: "2026-12-04-peers",
    date: "2026-12-04",
    title: "Blocks, Loop, Marketing and json-render accept components 0.9",
    packages: ["blocks 0.10.1", "loop 0.8.1", "marketing 0.1.1", "json-render 0.4.1"],
    changes: [
      "The components peer range moves to ^0.9.0, so an app on components 0.9 gets one copy and no peer warnings.",
    ],
  },
  {
    id: "2026-12-04-motion",
    date: "2026-12-04",
    title: "Activity Timeline, the On This Page rail and motion that feels right",
    packages: ["tokens 0.7.0", "components 0.9.0"],
    changes: [
      "New Activity Timeline: days side by side with today centred on the right, sessions that open in place to show the pages they touched, kept highlights and a preview.",
      "On This Page has a rail variant with a pill preview on hover, reading time left and a ticking clock, and works inside a scroll container.",
      "Tokens add a strong ease-out, an in-out and a drawer curve as --ease-locus-out, --ease-locus-in-out and --ease-locus-drawer (ease-locus-* classes); Tailwind's own ease-out and ease-in-out are left alone. Overlays, menus and selects open on ease-locus-out, and Select opens from its trigger.",
      "Tokens add text-3xs (0.625rem) to the type scale for initials and badge counts.",
      "Buttons scale on press, follow-up tooltips open instantly, sheets are faster and exits ease out.",
      "ButtonGroupText and the accordion label have their own data-slot, so they can be styled.",
    ],
  },
  {
    id: "2026-11-13-marketing",
    date: "2026-11-13",
    title: "Marketing blocks for landing pages",
    packages: ["marketing 0.1.0"],
    changes: [
      "New package @locusgraph/marketing: Navbar, Hero, Features, FeatureRows, LogoCloud, Testimonials, Pricing, Faq, CtaBand, Waitlist and Footer, with content as props.",
      "Blocks are server components; only the navbar menu, the pricing toggle and the waitlist form run on the client.",
    ],
  },
  {
    id: "2026-11-13-theming",
    date: "2026-11-13",
    title: "Theme Locus with the shadcn variables",
    packages: [
      "tokens 0.6.0",
      "components 0.8.0",
      "blocks 0.10.0",
      "loop 0.8.0",
      "json-render 0.4.0",
    ],
    changes: [
      "Every color reads the shadcn variable first (--primary, --background, --border…) and falls back to the Locus value. An app that already defines shadcn variables now sees them in Locus components.",
      "--radius drives a radius scale for fields, menus and dialogs; pills use rounded-pill and --radius-pill.",
      "--font-sans, --font-heading and --font-mono set in :root reach every component, buttons and toasts included.",
      "core.css leaves out the fonts, the 17px root size and the pointer cursor; fonts.css and document.css add them back.",
      "Components built on a large library also have their own import paths: /chart, /calendar, /carousel, /combobox, /command, /drawer, /hook-form, /input-otp, /resizable and /toaster.",
    ],
  },
  {
    id: "2026-11-12-peers",
    date: "2026-11-12",
    title: "Blocks, Loop and json-render accept components 0.7",
    packages: ["blocks 0.9.1", "loop 0.7.1", "json-render 0.3.1"],
    changes: [
      "The components peer range moves to ^0.7.0, so an app on components 0.7 gets one copy and no peer warnings.",
      "Loop's model picker and context popover drop the overlay shadow, like the other overlays.",
    ],
  },
  {
    id: "2026-11-12",
    date: "2026-11-12",
    title: "Counts in the app sidebar",
    packages: ["components 0.7.0"],
    changes: [
      "AppSidebar nav items take an optional count, read as part of the link name and kept for screen readers when the sidebar collapses to icons.",
      "useIsMobile and the docs active section hook start with use client, so a server component can import them.",
      "@phosphor-icons/react is a caret range instead of an exact pin.",
    ],
  },
  {
    id: "2026-11-10",
    date: "2026-11-10",
    title: "Overlays without shadows",
    packages: ["components 0.6.2"],
    changes: [
      "Dialogs, sheets, drawers, popovers, menus, selects, comboboxes, chart tooltips and toasts drop the overlay shadow and keep their border or ring.",
    ],
  },
  {
    id: "2026-11-07",
    date: "2026-11-07",
    title: "More blocks for models, local times and the SpendGraph mark",
    packages: ["blocks 0.9.0", "loop 0.7.0", "json-render 0.3.0", "brand 0.4.0"],
    changes: [
      "SpendGraphMark, the tally stick, alone and in SpendGraphWordmark withMark, also as spendgraph-mark.svg.",
      "json-render catalog adds Quota, UsageAlert and KeysEmpty, with links bound to state.",
      "TopUp takes settled and shows the outcome in place of the packs.",
      "Approval and Decision Log times show in the viewer's time zone after hydration, UTC before.",
    ],
  },
  ...octoberEntries,
];
