import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

import pkg from './package.json';

// https://vitejs.dev/config/
export default defineConfig({
	// The messages are compiled by `mise run i18n:compile` (see mise.toml), not
	// by Paraglide's Vite plugin: one compiler, one set of options.
	plugins: [svelte()],
	define: {
		__APP_VERSION__: JSON.stringify(pkg.version),
	},
	base: '/wadokei/',
	build: {
		outDir: './dist',
	},
});
