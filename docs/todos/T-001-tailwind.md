# T-001: Styles in Tailwind

The standard (`gwi/user-interface-design.md`) asks for Tailwind wherever the
platform can use it. The styles are SCSS: the colour variables and global
rules in `src/app.scss`, and component styles in the `<style>` blocks of the
Svelte components (`Period.svelte` selects period colours by the class from
`slugify(period.solarTime)`).

Size: small to medium. About ten components, and the SVG parts mostly set
fill and stroke through CSS variables, which Tailwind can keep as theme
values. Found during the repository set-up, 2026-12-25.
