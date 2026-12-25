<script lang="ts">
	import { LANGUAGES, language, t, type Language } from '../lib/i18n';
	import { settings } from '../lib/settings';

	function choose(code: Language): void {
		settings.update((current) => ({ ...current, language: code }));
	}
</script>

<nav class="language-switcher" aria-label={$t.language}>
	{#each LANGUAGES as option (option.code)}
		<button
			type="button"
			lang={option.code}
			aria-pressed={$language === option.code}
			on:click={() => choose(option.code)}>{option.short}</button
		>
	{/each}
</nav>

<style lang="scss">
	.language-switcher {
		position: absolute;
		top: 1rem;
		right: 1rem;
		z-index: 5;
		display: flex;
		border: 1px solid var(--line-color);
		border-radius: 999px;
		overflow: hidden;
		background-color: var(--label-bg-color);
		font-size: 0.85rem;

		button {
			padding: 0.3rem 0.7rem;
			border: none;
			background: transparent;
			color: var(--font-color);
			font: inherit;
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
					var(--period-day-bg-color) 60%,
					transparent
				);
			}
		}
	}
</style>
