<script lang="ts">
	import { DAY_BOUNDARIES, type DayBoundary } from '../lib/dayBoundary';
	import { settings } from '../lib/settings';

	// Radio groups need a name that is unique on the page; the picker appears
	// both in the settings panel and in the article.
	export let name: string;

	const labels: Record<DayBoundary, { title: string; detail: string }> = {
		'sun-depression': {
			title: 'Dawn and dusk, sun 7.36° below the horizon',
			detail: 'The official rule from 1798 to 1871. Recommended.',
		},
		'fixed-offset': {
			title: 'Dawn and dusk, 36 minutes before sunrise and after sunset',
			detail: 'The older rule of the almanacs, before 1798.',
		},
		'sunrise-sunset': {
			title: 'Sunrise and sunset',
			detail: 'A modern simplification, not what the Edo clocks did.',
		},
	};

	function choose(boundary: DayBoundary): void {
		settings.update((current) => ({ ...current, dayBoundary: boundary }));
	}
</script>

<fieldset class="day-boundary-picker">
	<legend>Day and night begin at</legend>
	{#each DAY_BOUNDARIES as boundary (boundary)}
		<label class="day-boundary-picker__option">
			<input
				type="radio"
				{name}
				value={boundary}
				checked={$settings.dayBoundary === boundary}
				on:change={() => choose(boundary)}
			/>
			<span>
				<span class="day-boundary-picker__title">{labels[boundary].title}</span>
				<span class="day-boundary-picker__detail"
					>{labels[boundary].detail}</span
				>
			</span>
		</label>
	{/each}
</fieldset>

<style lang="scss">
	.day-boundary-picker {
		margin: 0.75rem 0;
		padding: 0;
		border: none;
		text-align: left;

		legend {
			padding: 0;
			margin-bottom: 0.5rem;
			font-weight: 600;
		}

		&__option {
			display: flex;
			gap: 0.6rem;
			align-items: flex-start;
			padding: 0.5rem 0.6rem;
			margin-bottom: 0.4rem;
			border: 1px solid var(--line-color);
			border-radius: 0.5rem;
			cursor: pointer;

			&:has(input:checked) {
				border-color: var(--font-color);
				background-color: color-mix(
					in srgb,
					var(--period-day-bg-color) 45%,
					transparent
				);
			}

			input {
				margin-top: 0.3rem;
				accent-color: var(--period-sunrise-bg-color);
			}
		}

		&__title {
			display: block;
		}

		&__detail {
			display: block;
			font-size: 0.85em;
			opacity: 0.75;
		}
	}
</style>
