<script lang="ts">
	import { onMount } from 'svelte';

	import Wadokei from './components/Wadokei.svelte';
	import LocationSettings from './components/LocationSettings.svelte';

	import {
		deriveLocationFromTimeZone,
		getBrowserTimeZone,
		type ClockLocation,
		type StoredLocation,
	} from './lib/location';
	import { settings } from './lib/settings';

	let time = new Date();

	const timeZoneLocation = deriveLocationFromTimeZone(
		getBrowserTimeZone(),
		time,
	);

	$: location = ($settings.location ?? timeZoneLocation) as ClockLocation;

	let isSettingsOpen =
		$settings.location === null && !$settings.isTimeZoneNoticeDismissed;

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
		settings.update((current) => ({
			...current,
			isTimeZoneNoticeDismissed: true,
		}));
	}
</script>

<main>
	<Wadokei {time} latitude={location.latitude} longitude={location.longitude} />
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
		class="location-button"
		type="button"
		aria-label="Location settings"
		title="Location settings"
		on:click={() => (isSettingsOpen = true)}
	>
		<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
			<path
				fill="currentColor"
				d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"
			/>
		</svg>
		{#if location.source === 'timezone'}
			<span class="location-button__hint">Approximate</span>
		{/if}
	</button>
{/if}

<style lang="scss">
	.location-button {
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
