# Architecture

The core data flow: `App.svelte` holds the live clock tick and the location (see below) → passes `time`, `latitude`, `longitude` and the chosen day boundary to `Wadokei.svelte` → gets dawn and dusk from `getDayBorders` in `src/lib/dayBoundary.ts` → calls `getTimedPeriods()` to convert the 6 day periods and 6 night periods into `TimedPeriod` objects with absolute start offsets and durations in seconds from midnight.

**Location:** `src/lib/location.ts` models where the coordinates come from as a union (`timezone` | `browser` | `manual`). Without a stored choice, the clock uses the principal city of the browser's IANA time zone, looked up in the generated `src/lib/timezoneCoordinates.ts` (regenerate with `mise run generate:timezones`). `LocationSettings.svelte` lets the user share the browser location or enter coordinates. All settings persist in `localStorage` under `wadokei:settings` via the store in `src/lib/settings.ts`; nothing leaves the browser.

**Day boundary:** where day and night begin (ake-mutsu and kure-mutsu) follows one of three rules, chosen in the settings panel or in the article under the clock and stored with the other settings: the sun 7°21′40″ below the horizon (default, the Kansei calendar of 1798), 36 minutes before sunrise and after sunset (the older almanacs), or sunrise and sunset. When the sun never sinks to 7°21′40″ (summer nights north of about 59°) the 36 minutes are used. The history and sources are in `docs/research/wadokei-day-boundary/FINDINGS.md`; `About.svelte` retells them for visitors.

**Languages:** the page speaks English, German and Japanese. UI strings and clock labels live in `src/lib/i18n/{en,de,ja}.ts` (shape in `messages.ts`); the article is one component per language in `src/components/about/`. Without a stored choice the first matching browser language wins, else English; the switcher at the top right (`LanguageSwitcher.svelte`) stores a choice. A change to the article's facts must be made in all three files.

**Key coordinate system:** The SVG uses a polar layout centered at `(0,0)` with `viewBox="-1510 -1510 3020 3020"`. 12 o'clock is up (negative Y). All angles are in radians, computed from seconds-since-midnight via `secondsToRadians` (maps 86400 s → 2π). Period slices are rendered by `generateCircleSectionPath`, which produces SVG arc path fragments for a wedge of a given angular width.

**Period rendering:** Each `Period.svelte` receives a `TimedPeriod` and a `radius`. It rotates a `<g>` by `startAngle + (angle/2) + π` so the wedge is centered on its midpoint. Inside the group are: `Ticks`, `SolarTime`, `Zodiac`, and `Numeral` sub-components, all laying out text and marks along the arc.

**Hand:** `Hand.svelte` draws the clock hand and center ornament in SVG, rotated by `dateToRadians(time) + π`. It also renders the current time as a text element in _Pinyon Script_ cursive.

**Clock faces and themes:** the visitor picks one of four faces in the settings panel (stored as `design`, default `makie`): Makie, Sumi and Sora in `src/components/designs/`, sharing the period angles and path helpers in `src/lib/designs/face.ts`, and the classic `Wadokei.svelte` described below. A sun and moon switch at the top right stores `theme` (`light` or `dark`; none means follow the system). `App.svelte` mirrors both as `data-design` and `data-theme` on `<html>`, and `app.scss` picks each face's dark or light colour set from them.

**Styling:** All colors are CSS custom properties defined in `app.scss`. Period background colors vary by solar phase (`--period-day-bg-color`, `--period-night-bg-color`, `--period-sunrise-bg-color`, `--period-sunset-bg-color`). The class applied to each period `<g>` is derived from `slugify(period.solarTime)`, which must match the SCSS selectors in `Period.svelte`.

**Fonts:** Pinyon Script, Zen Antique Soft and Yuji Boku (only the slices the Sumi face draws) are self-hosted in `public/fonts/` (a copy of the Google Fonts stylesheet with its unicode-range slices, plus each font's OFL licence), linked from `index.html`. The page must not load anything from another host.
