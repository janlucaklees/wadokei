<script lang="ts">
	import {
		chooseLocale,
		getLocale,
		LOCALE_SHORT,
		locales,
		m,
		type Locale,
	} from '../lib/i18n';

	const current = getLocale();

	// Stores the choice and reloads the page in the new language.
	function choose(locale: Locale): void {
		if (locale !== current) chooseLocale(locale);
	}
</script>

<nav class="language-switcher" aria-label={m.language()}>
	{#each locales as locale (locale)}
		<button
			type="button"
			lang={locale}
			aria-pressed={current === locale}
			on:click={() => choose(locale)}>{LOCALE_SHORT[locale]}</button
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
