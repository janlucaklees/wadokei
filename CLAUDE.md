# wadokei

An SVG clock for the traditional Japanese time system (和時計): day and night
are each divided into six periods whose length follows sunrise and sunset at
the user's location. A static Svelte app (Vite, Bun, TypeScript) without a
backend. Live at <https://janlucaklees.github.io/wadokei/>.

- `docs/architecture.md`: how the clock is computed and drawn, the location
  model, styling and fonts. Read it before changing `src/`.
- `src/lib/timezoneCoordinates.ts` is generated
  (`mise run generate:timezones`); don't edit it by hand.
- Texts live in `messages/{en,de,ja}.json` (Paraglide); never edit the
  generated `src/paraglide/`. The article is `src/components/about/`, one
  file per language.
- `public/fonts/`: the self-hosted fonts. The page must not load anything
  from another host.
- `docs/todos/`: open to-dos, one file each.

## Running and checking

Everything goes through `mise run <task>`; `mise tasks` lists them. After a
clone or a new worktree, `mise trust` and then `mise run init`.
`mise run start` prints this checkout's address; the base path is
`/wadokei/` (`vite.config.ts`). `mise run check` runs the light checks a
pull request runs. There are no tests.

## CI and releases

`ci.yml` runs the light checks on pull requests. On `master` it runs them
again, moves `stable` to that commit and calls `pages.yml`, which builds the
site from `stable` into `dist/` and deploys it to GitHub Pages. The build
output is never committed.
