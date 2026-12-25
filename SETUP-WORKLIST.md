# Set-up work list

Inspection against `sop:standards` (Repository, tooling and infrastructure),
2026-12-25. Deleted before the merge; the verdicts go into the pull request.

## Meets it

- **Runtime and language:** Bun and TypeScript (`package.json`, `bun.lock`).
- **Frontend framework:** Svelte, an existing project keeps it.
- **Default branch:** `master`, hosted on GitHub.
- **Secrets:** none; the app has no settings file and no credentials.
- **Tag check on push:** `.husky/pre-push` refuses bad tags (moves to lefthook below).

## Fix now

All entries by the set-up session (one agent, they share files).

- [ ] **Formatter settings:** `.prettierrc` sets `trailingComma` and `printWidth`; the
      standard is tabs, single quotes, semicolons and defaults otherwise. Prettier needs
      `prettier-plugin-svelte` from the packages, so it runs isolated. Whole repo
      reformatted in a commit of its own.
- [ ] **Task runner:** `Makefile` and `package.json` scripts, no `mise.toml`. Needs
      `mise.toml` with `init`, format, lint, typecheck, reuse, build, start, stop.
- [ ] **Commit hooks:** husky + lint-staged call `bun`/`bunx` on the host and run
      ESLint on the host with access to the home folder. Needs lefthook: format the
      staged files, lint, type check, REUSE, build, Conventional Commit check, tag check
      with `use_stdin`. `core.hooksPath` must point back to `.git/hooks`.
- [ ] **Tools on the host:** ESLint, svelte-check, Vite and the timezone generator run
      with host `bun`. Needs `flake.nix` (+ lock), `scripts/isolated.sh` for what runs
      package code, a Debian devtools image for installs and the dev server.
- [ ] **Linters:** only ESLint. Missing: shellcheck/shfmt (new scripts), yamllint,
      markdownlint-cli2, lychee, actionlint, zizmor, hadolint, deadnix/nixfmt.
- [ ] **Type check fails:** `svelte-check` reports two errors in `src/types/`. Must be
      green for the light checks.
- [ ] **Side by side:** `docker-compose.yml` publishes fixed host port 5173, uses
      `${UID}` without `:?`, Alpine image, no Traefik labels, no per-checkout name.
      Needs Traefik routing `<branch>.wadokei.localhost`, `HOST_UID`/`HOST_GID` from
      mise, `.example.env` + `worktree:init`, health check.
- [ ] **Dockerfile:** production image that copies `./public` (not in the repo, so the
      build fails) and has no health check. The site is static on GitHub Pages, nothing
      keeps running in production: removed together with the `image-*` targets.
- [ ] **Licence:** none. Sole author, not a fork, so `PolyForm-Noncommercial-1.0.0` via
      `REUSE.toml`; README gets the licence section and loses "Open source becomes
      meaningful…", which the licence contradicts.
- [ ] **CI:** none. Needs `ci.yml` (light checks on pull requests; on `master` the
      checks, then `stable` moves) and the site built from `stable` and deployed.
- [ ] **Shipping:** build output is committed to `docs/` on `master` and served by
      legacy Pages; the site is not built from `stable`, and `docs/` collides with the
      project's docs. Vite writes to `dist/`, `docs/index.html` and `docs/assets/` go,
      Pages switches to the Actions deploy.
- [ ] **CLAUDE.md:** names `yarn` commands that are not used, and is longer than forty
      lines. Architecture notes move to `docs/architecture.md`.

## To-do

- **Tailwind** (`gwi/user-interface-design.md`): styles are SCSS. `docs/todos/T-001`.

## Does not apply

- **Smoke and regression tests, nightly run:** the project has no tests.
- **Structure Checker:** the repository is public; the action lives in a private one.
- **Health check of a production image, containers in production:** nothing keeps
  running in production, the site is static.
- **SOPS:** no secrets.
- **OpenAPI, server code layout:** no backend.
- **Protect `master`:** done right after the merge, with `protect-master.sh checks`.
