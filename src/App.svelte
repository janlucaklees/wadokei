<script lang="ts">
	import { onMount } from 'svelte';

	import Wadokei from './components/Wadokei.svelte';
	import Sumi from './components/designs/Sumi.svelte';
	import Makie from './components/designs/Makie.svelte';
	import Sora from './components/designs/Sora.svelte';
	import LocationSettings from './components/LocationSettings.svelte';
	import About from './components/About.svelte';
	import LanguageSwitcher from './components/LanguageSwitcher.svelte';
	import ThemeSwitcher from './components/ThemeSwitcher.svelte';

	import {
		deriveLocationFromTimeZone,
		getBrowserTimeZone,
		type ClockLocation,
		type StoredLocation,
	} from './lib/location';
	import { language, t } from './lib/i18n';
	import { settings } from './lib/settings';

	let time = new Date();

	const timeZoneLocation = deriveLocationFromTimeZone(
		getBrowserTimeZone(),
		time,
	);

	$: location = ($settings.location ?? timeZoneLocation) as ClockLocation;

	let isSettingsOpen = false;

	const faces = { makie: Makie, sumi: Sumi, sora: Sora } as const;

	// The design and the theme set the page's colours through attributes on
	// <html>, read by app.scss.
	$: if (typeof document !== 'undefined') {
		const root = document.documentElement;
		if ($settings.design === 'classic') delete root.dataset.design;
		else root.dataset.design = $settings.design;
		if ($settings.theme) root.dataset.theme = $settings.theme;
		else delete root.dataset.theme;
	}

	$: if (typeof document !== 'undefined') {
		document.documentElement.lang = $language;
	}

	onMount(() => {
		const interval = setInterval(() => {
			time = new Date();
		}, 1000);

		return () => clearInterval(interval);
	});

	function handleChooseLocation(event: CustomEvent<StoredLocation>): void {
		settings.update((current) => ({ ...current, location: event.detail }));
	}

	function handleResetLocation(): void {
		settings.update((current) => ({ ...current, location: null }));
	}

	function handleCloseSettings(): void {
		isSettingsOpen = false;
	}
</script>

<main>
	<section class="clock" aria-label={$t.clockLabel}>
		<div class="clock__controls">
			<ThemeSwitcher />
			<LanguageSwitcher />
		</div>
		<div class="clock__face">
			{#if $settings.design !== 'classic'}
				<svelte:component
					this={faces[$settings.design]}
					{time}
					latitude={location.latitude}
					longitude={location.longitude}
					dayBoundary={$settings.dayBoundary}
				/>
			{:else}
				<Wadokei
					{time}
					latitude={location.latitude}
					longitude={location.longitude}
					dayBoundary={$settings.dayBoundary}
				/>
			{/if}
		</div>
		<a class="clock__more" href="#about">{$t.aboutLink}</a>
	</section>

	<About {time} latitude={location.latitude} longitude={location.longitude} />
</main>

{#if isSettingsOpen}
	<LocationSettings
		{location}
		on:choose={handleChooseLocation}
		on:reset={handleResetLocation}
		on:close={handleCloseSettings}
	/>
{:else}
	<button
		class="settings-button"
		type="button"
		on:click={() => (isSettingsOpen = true)}
	>
		<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
			<path
				fill="currentColor"
				fill-rule="evenodd"
				d="M10.3 2h3.4l.5 2.6a7.8 7.8 0 0 1 1.9 1.1l2.5-.9 1.7 3-2 1.7a7.9 7.9 0 0 1 0 2.2l2 1.7-1.7 3-2.5-.9a7.8 7.8 0 0 1-1.9 1.1l-.5 2.6h-3.4l-.5-2.6a7.8 7.8 0 0 1-1.9-1.1l-2.5.9-1.7-3 2-1.7a7.9 7.9 0 0 1 0-2.2l-2-1.7 1.7-3 2.5.9a7.8 7.8 0 0 1 1.9-1.1L10.3 2ZM12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"
			/>
		</svg>
		<span>{$t.settings}</span>
	</button>
{/if}

<style lang="scss">
	.clock {
		position: relative;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		justify-content: center;
		height: 100vh;
		height: 100svh;
		padding: min(8vh, 8vw);

		&__controls {
			position: absolute;
			top: 1rem;
			right: 1rem;
			z-index: 5;
			display: flex;
			gap: 0.5rem;
		}

		&__face {
			width: min(100%, calc(100svh - 2 * min(8vh, 8vw)));
			aspect-ratio: 1;
		}

		&__more {
			position: absolute;
			bottom: 1rem;
			left: 50%;
			transform: translateX(-50%);
			color: inherit;
			font-size: 0.9rem;
			text-decoration: none;
			opacity: 0.6;
			transition: opacity 0.2s;

			&:hover,
			&:focus-visible {
				opacity: 1;
			}

			// On narrow screens the centred link would run into the settings button.
			@media (max-width: 480px) {
				left: 1rem;
				transform: none;
			}
		}
	}

	.settings-button {
		position: fixed;
		right: 1rem;
		bottom: 1rem;
		display: flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.4rem 0.6rem;
		border: 1px solid var(--line-color);
		border-radius: 999px;
		background-color: var(--label-bg-color);
		color: var(--font-color);
		font: inherit;
		font-size: 0.85rem;
		cursor: pointer;
		opacity: 0.7;
		transition: opacity 0.2s;

		&:hover,
		&:focus-visible {
			opacity: 1;
		}
	}
</style>
