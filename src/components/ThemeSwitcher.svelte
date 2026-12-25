<script lang="ts">
	import { onMount } from 'svelte';

	import { THEMES, type Theme } from '../lib/appearance';
	import { m, themeLabel } from '../lib/i18n';
	import { settings } from '../lib/settings';

	// Without a stored choice the page follows the system; the switch shows
	// which of the two that currently is.
	let systemTheme: Theme = 'dark';
	onMount(() => {
		const query = window.matchMedia('(prefers-color-scheme: light)');
		const update = (): void => {
			systemTheme = query.matches ? 'light' : 'dark';
		};
		update();
		query.addEventListener('change', update);
		return () => query.removeEventListener('change', update);
	});

	$: current = $settings.theme ?? systemTheme;

	function choose(theme: Theme): void {
		settings.update((previous) => ({ ...previous, theme }));
	}
</script>

<nav class="theme-switcher" aria-label={m.theme()}>
	{#each THEMES as theme (theme)}
		<button
			type="button"
			aria-label={themeLabel[theme]()}
			title={themeLabel[theme]()}
			aria-pressed={current === theme}
			on:click={() => choose(theme)}
		>
			<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
				{#if theme === 'light'}
					<circle cx="12" cy="12" r="4.5" fill="currentColor" />
					{#each Array(8) as _, index (index)}
						<line
							x1="12"
							y1="2.5"
							x2="12"
							y2="5"
							stroke="currentColor"
							stroke-width="1.8"
							stroke-linecap="round"
							transform={`rotate(${index * 45} 12 12)`}
						/>
					{/each}
				{:else}
					<path
						fill="currentColor"
						d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"
					/>
				{/if}
			</svg>
		</button>
	{/each}
</nav>

<style lang="scss">
	.theme-switcher {
		display: flex;
		border: 1px solid var(--line-color);
		border-radius: 999px;
		overflow: hidden;
		background-color: var(--label-bg-color);

		button {
			display: flex;
			align-items: center;
			padding: 0.3rem 0.6rem;
			border: none;
			background: transparent;
			color: var(--font-color);
			cursor: pointer;
			opacity: 0.6;
			transition: opacity 0.2s;

			&:hover,
			&:focus-visible {
				opacity: 1;
			}

			&[aria-pressed='true'] {
				opacity: 1;
				background-color: color-mix(
					in srgb,
					var(--accent-color) 60%,
					transparent
				);
			}
		}
	}
</style>
