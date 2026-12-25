<script lang="ts">
	import { createEventDispatcher } from 'svelte';

	import {
		isValidCoordinates,
		requestBrowserCoordinates,
		type ClockLocation,
		type StoredLocation,
	} from '../lib/location';
	import DayBoundaryPicker from './DayBoundaryPicker.svelte';

	export let location: ClockLocation;

	const dispatch = createEventDispatcher<{
		choose: StoredLocation;
		reset: void;
		close: void;
	}>();

	let isLocating = false;
	let browserError = '';
	let manualError = '';
	let latitudeInput = formatCoordinate(location.latitude);
	let longitudeInput = formatCoordinate(location.longitude);

	$: hasCity = location.source !== 'timezone' || location.latitude !== 0;

	function formatCoordinate(value: number): string {
		return String(Math.round(value * 10000) / 10000);
	}

	async function handleUseBrowserLocation(): Promise<void> {
		isLocating = true;
		browserError = '';
		manualError = '';
		try {
			const coordinates = await requestBrowserCoordinates();
			latitudeInput = formatCoordinate(coordinates.latitude);
			longitudeInput = formatCoordinate(coordinates.longitude);
			dispatch('choose', { source: 'browser', ...coordinates });
		} catch (error) {
			browserError = (error as Error).message;
		} finally {
			isLocating = false;
		}
	}

	function handleSaveManualCoordinates(): void {
		const latitude = Number(String(latitudeInput).replace(',', '.'));
		const longitude = Number(String(longitudeInput).replace(',', '.'));
		if (
			String(latitudeInput).trim() === '' ||
			String(longitudeInput).trim() === ''
		) {
			manualError = 'Please enter both latitude and longitude.';
			return;
		}
		if (!isValidCoordinates(latitude, longitude)) {
			manualError =
				'Latitude must be between -90 and 90, longitude between -180 and 180 (decimal degrees).';
			return;
		}

		manualError = '';
		browserError = '';
		dispatch('choose', { source: 'manual', latitude, longitude });
	}
</script>

<section class="location-settings" aria-labelledby="location-settings-title">
	<header class="location-settings__header">
		<h2 id="location-settings-title">Settings</h2>
		<button
			class="location-settings__close"
			type="button"
			aria-label="Close"
			on:click={() => dispatch('close')}>×</button
		>
	</header>

	<h3>Location</h3>
	{#if location.source === 'timezone'}
		{#if hasCity}
			<p>
				The clock currently uses an approximate location based on your time
				zone,
				<strong>{location.timeZone}</strong>. Sunrise and sunset, and with them
				the length of each hour, may be off by several minutes.
			</p>
		{:else}
			<p>
				Your time zone, <strong>{location.timeZone}</strong>, does not tell
				where you are, so the clock assumes a place on the equator. The hours
				may be off considerably.
			</p>
		{/if}
		<p>For an exact clock, share your location or enter your coordinates.</p>
	{:else if location.source === 'browser'}
		<p>
			The clock uses the location your browser shared:
			<strong
				>{formatCoordinate(location.latitude)}, {formatCoordinate(
					location.longitude,
				)}</strong
			>.
		</p>
	{:else}
		<p>
			The clock uses the coordinates you entered:
			<strong
				>{formatCoordinate(location.latitude)}, {formatCoordinate(
					location.longitude,
				)}</strong
			>.
		</p>
	{/if}

	<button
		class="location-settings__primary"
		type="button"
		disabled={isLocating}
		on:click={handleUseBrowserLocation}
	>
		{isLocating
			? 'Locating…'
			: location.source === 'browser'
				? 'Update my location'
				: 'Use my location'}
	</button>
	{#if browserError}
		<p class="location-settings__error" role="alert">{browserError}</p>
	{/if}

	<form
		class="location-settings__form"
		on:submit|preventDefault={handleSaveManualCoordinates}
	>
		<fieldset>
			<legend>Or enter coordinates (decimal degrees)</legend>
			<label>
				Latitude
				<input
					name="latitude"
					inputmode="decimal"
					autocomplete="off"
					placeholder="e.g. 35.6895"
					bind:value={latitudeInput}
				/>
			</label>
			<label>
				Longitude
				<input
					name="longitude"
					inputmode="decimal"
					autocomplete="off"
					placeholder="e.g. 139.6917"
					bind:value={longitudeInput}
				/>
			</label>
			<button type="submit">Save coordinates</button>
		</fieldset>
		{#if manualError}
			<p class="location-settings__error" role="alert">{manualError}</p>
		{/if}
	</form>

	{#if location.source !== 'timezone'}
		<button
			class="location-settings__link"
			type="button"
			on:click={() => dispatch('reset')}
		>
			Forget my location and use the time zone again
		</button>
	{/if}

	<DayBoundaryPicker name="day-boundary-settings" />
	<a class="location-settings__read" href="#day-boundary">What do these mean?</a
	>

	<p class="location-settings__privacy">
		Your settings and location are stored only in this browser and are never
		sent anywhere.
	</p>
</section>

<style lang="scss">
	.location-settings {
		position: fixed;
		right: 1rem;
		bottom: 1rem;
		z-index: 10;
		box-sizing: border-box;
		width: min(24rem, calc(100vw - 2rem));
		max-height: calc(100vh - 2rem);
		overflow-y: auto;
		padding: 1rem 1.25rem;
		border: 1px solid var(--line-color);
		border-radius: 0.75rem;
		background-color: var(--label-bg-color);
		box-shadow: 0 0.5rem 2rem rgb(0 0 0 / 0.35);
		text-align: left;
		font-size: 0.9rem;

		&__header {
			display: flex;
			align-items: center;
			justify-content: space-between;
		}

		h2 {
			margin: 0;
			font-size: 1.1rem;
		}

		h3 {
			margin: 1rem 0 0.25rem;
			font-size: 1rem;
		}

		&__read {
			color: inherit;
		}

		p {
			margin: 0.5rem 0;
		}

		button,
		input {
			font: inherit;
			color: inherit;
		}

		button {
			cursor: pointer;
			border: 1px solid var(--line-color);
			border-radius: 0.4rem;
			background: transparent;
			padding: 0.35rem 0.8rem;

			&:disabled {
				cursor: progress;
				opacity: 0.6;
			}
		}

		&__close {
			border: none !important;
			font-size: 1.4rem;
			line-height: 1;
			padding: 0 0.25rem !important;
		}

		&__primary {
			width: 100%;
			margin: 0.5rem 0;
			background-color: var(--period-day-bg-color) !important;
		}

		&__form {
			fieldset {
				display: grid;
				grid-template-columns: 1fr 1fr;
				gap: 0.5rem;
				margin: 0.75rem 0 0;
				padding: 0;
				border: none;
			}

			legend {
				padding: 0;
				margin-bottom: 0.5rem;
			}

			label {
				display: flex;
				flex-direction: column;
				gap: 0.2rem;
			}

			input {
				box-sizing: border-box;
				width: 100%;
				padding: 0.35rem 0.5rem;
				border: 1px solid var(--line-color);
				border-radius: 0.4rem;
				background: transparent;
			}

			button {
				grid-column: 1 / -1;
			}
		}

		&__link {
			margin-top: 0.75rem;
			border: none !important;
			padding: 0 !important;
			text-decoration: underline;
		}

		&__error {
			color: #e2725b;
		}

		&__privacy {
			margin-top: 0.75rem !important;
			opacity: 0.75;
			font-size: 0.8rem;
		}
	}
</style>
