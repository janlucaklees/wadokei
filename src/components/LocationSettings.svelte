<script lang="ts">
	import { createEventDispatcher } from 'svelte';

	import {
		GeolocationError,
		isValidCoordinates,
		requestBrowserCoordinates,
		type ClockLocation,
		type StoredLocation,
	} from '../lib/location';
	import { geolocationMessage, m, type GeolocationFailure } from '../lib/i18n';
	import DayBoundaryPicker from './DayBoundaryPicker.svelte';
	import DesignPicker from './DesignPicker.svelte';

	export let location: ClockLocation;

	const dispatch = createEventDispatcher<{
		choose: StoredLocation;
		reset: void;
		close: void;
	}>();

	let isLocating = false;
	let browserError: GeolocationFailure | null = null;
	let manualError: 'bothCoordinatesNeeded' | 'coordinatesOutOfRange' | null =
		null;
	let latitudeInput = formatCoordinate(location.latitude);
	let longitudeInput = formatCoordinate(location.longitude);

	$: hasCity = location.source !== 'timezone' || location.latitude !== 0;

	function formatCoordinate(value: number): string {
		return String(Math.round(value * 10000) / 10000);
	}

	async function handleUseBrowserLocation(): Promise<void> {
		isLocating = true;
		browserError = null;
		manualError = null;
		try {
			const coordinates = await requestBrowserCoordinates();
			latitudeInput = formatCoordinate(coordinates.latitude);
			longitudeInput = formatCoordinate(coordinates.longitude);
			dispatch('choose', { source: 'browser', ...coordinates });
		} catch (error) {
			browserError =
				error instanceof GeolocationError ? error.reason : 'unavailable';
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
			manualError = 'bothCoordinatesNeeded';
			return;
		}
		if (!isValidCoordinates(latitude, longitude)) {
			manualError = 'coordinatesOutOfRange';
			return;
		}

		manualError = null;
		browserError = null;
		dispatch('choose', { source: 'manual', latitude, longitude });
	}
</script>

<section class="location-settings" aria-labelledby="location-settings-title">
	<header class="location-settings__header">
		<h2 id="location-settings-title">{m.settings()}</h2>
		<button
			class="location-settings__close"
			type="button"
			aria-label={m.close()}
			on:click={() => dispatch('close')}>×</button
		>
	</header>

	<DesignPicker />

	<h3>{m.location()}</h3>
	{#if location.source === 'timezone'}
		{#if hasCity}
			<p>
				{m.timeZoneApproximate_before()}<strong>{location.timeZone}</strong
				>{m.timeZoneApproximate_after()}
			</p>
		{:else}
			<p>
				{m.timeZoneEquator_before()}<strong>{location.timeZone}</strong
				>{m.timeZoneEquator_after()}
			</p>
		{/if}
		<p>{m.forExactClock()}</p>
	{:else}
		{@const framed =
			location.source === 'browser'
				? {
						before: m.browserLocation_before(),
						after: m.browserLocation_after(),
					}
				: {
						before: m.manualLocation_before(),
						after: m.manualLocation_after(),
					}}
		<p>
			{framed.before}<strong
				>{formatCoordinate(location.latitude)}, {formatCoordinate(
					location.longitude,
				)}</strong
			>{framed.after}
		</p>
	{/if}

	<button
		class="location-settings__primary"
		type="button"
		disabled={isLocating}
		on:click={handleUseBrowserLocation}
	>
		{isLocating
			? m.locating()
			: location.source === 'browser'
				? m.updateMyLocation()
				: m.useMyLocation()}
	</button>
	{#if browserError}
		<p class="location-settings__error" role="alert">
			{geolocationMessage[browserError]()}
		</p>
	{/if}

	<form
		class="location-settings__form"
		on:submit|preventDefault={handleSaveManualCoordinates}
	>
		<fieldset>
			<legend>{m.enterCoordinates()}</legend>
			<label>
				{m.latitude()}
				<input
					name="latitude"
					inputmode="decimal"
					autocomplete="off"
					placeholder={m.latitudeExample()}
					bind:value={latitudeInput}
				/>
			</label>
			<label>
				{m.longitude()}
				<input
					name="longitude"
					inputmode="decimal"
					autocomplete="off"
					placeholder={m.longitudeExample()}
					bind:value={longitudeInput}
				/>
			</label>
			<button type="submit">{m.saveCoordinates()}</button>
		</fieldset>
		{#if manualError}
			<p class="location-settings__error" role="alert">{m[manualError]()}</p>
		{/if}
	</form>

	{#if location.source !== 'timezone'}
		<button
			class="location-settings__link"
			type="button"
			on:click={() => dispatch('reset')}
		>
			{m.forgetLocation()}
		</button>
	{/if}

	<DayBoundaryPicker name="day-boundary-settings" />
	<a class="location-settings__read" href="#day-boundary"
		>{m.whatDoTheseMean()}</a
	>

	<p class="location-settings__privacy">{m.privacy()}</p>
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
			background-color: var(--accent-color) !important;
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
