<script lang="ts">
	// Components
	import SvgPeriod from './Period.svelte';
	import SvgHour from './Hour.svelte';
	import SvgHand from './Hand.svelte';

	// Imports
	import { addDays } from 'date-fns';

	import getTimedPeriods from '../lib/getTimedPeriods.js';
	import { dayPeriods, nightPeriods } from '../lib/periods';
	import { getDayBorders, type DayBoundary } from '../lib/dayBoundary';

	// Props
	export let time: Date;
	export let latitude: number;
	export let longitude: number;
	export let dayBoundary: DayBoundary;

	export const radius: number = 1200;

	// The dial maps exactly 24 hours to one turn, so the night ends at today's
	// dawn plus one day; tomorrow's real dawn would leave a gap or an overlap.
	$: today = getDayBorders(time, latitude, longitude, dayBoundary);
</script>

<svg
	style="--radius: {radius}"
	class="wadokei"
	width="800"
	height="800"
	viewBox="-1510 -1510 3020 3020"
>
	{#each getTimedPeriods(dayPeriods, today.dawn, today.dusk) as period (period.period.zodiacSign)}
		<SvgPeriod timedPeriod={period} {radius} />
	{/each}

	{#each getTimedPeriods(nightPeriods, today.dusk, addDays(today.dawn, 1)) as period (period.period.zodiacSign)}
		<SvgPeriod timedPeriod={period} {radius} />
	{/each}

	{#each Array(24) as _, hour (hour)}
		<SvgHour {hour} {radius} />
	{/each}

	<SvgHand {time} {radius} />
</svg>

<style lang="scss">
	.wadokei {
		width: 100%;
		height: 100%;
		font-size: calc(var(--radius) * 0.04 * 1px);
	}
</style>
