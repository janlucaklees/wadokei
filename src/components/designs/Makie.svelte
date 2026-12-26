<script lang="ts">
	// The "Makie" face: gold on lacquer, like the cases the real clocks
	// were kept in. The dial turns and a fixed pointer at the top reads it,
	// as on many Edo-period clocks. Night wears a wave pattern, day a dust
	// of gold, dawn and dusk red lacquer.
	import { format } from 'date-fns';

	import {
		solarTimeLabel,
		zodiacLabel,
		type SolarTimeKey,
		type ZodiacSign,
	} from '../../lib/i18n';
	import type { DayBoundary } from '../../lib/dayBoundary';
	import {
		annulus,
		getFacePeriods,
		polar,
		secondsToAngle,
		seededRandom,
		textArc,
		timeToAngle,
	} from '../../lib/designs/face';

	export let time: Date;
	export let latitude: number;
	export let longitude: number;
	export let dayBoundary: DayBoundary;

	const INNER = 560;
	const OUTER = 1150;

	$: periods = getFacePeriods(time, latitude, longitude, dayBoundary);
	$: turn = -timeToAngle(time);

	function radialLine(angle: number, r0: number, r1: number): string {
		const [ax, ay] = polar(angle, r0);
		const [bx, by] = polar(angle, r1);
		return `M ${ax} ${ay} L ${bx} ${by}`;
	}

	const dustRandom = seededRandom(11);
	const dust = Array.from({ length: 34 }, () => ({
		x: dustRandom() * 220,
		y: dustRandom() * 220,
		r: 1.5 + dustRandom() * 3.5,
	}));

	const waveRings = [56, 42, 28, 14];
	const waveCentres: Array<[number, number]> = [
		[0, 0],
		[120, 0],
		[60, 30],
		[0, 60],
		[120, 60],
	];
</script>

<svg class="makie" viewBox="-1510 -1510 3020 3020" role="img">
	<defs>
		<!-- One wave pattern per night field, turned so that its waves rise
		     towards the rim along the field's middle radius. A single
		     pattern for the whole dial would face a different way in every
		     field. -->
		{#each periods as face (face.period.zodiacSign)}
			{#if !face.isDay}
				<pattern
					id={`makie-waves-${face.period.zodiacSign}`}
					width="120"
					height="60"
					patternUnits="userSpaceOnUse"
					patternTransform={`rotate(${(face.mid * 180) / Math.PI})`}
				>
					{#each waveCentres as [cx, cy], index (index)}
						{#each waveRings as r (r)}
							<circle class="makie__wave" {cx} {cy} {r} />
						{/each}
					{/each}
				</pattern>
			{/if}
		{/each}
		<pattern
			id="makie-dust"
			width="220"
			height="220"
			patternUnits="userSpaceOnUse"
		>
			{#each dust as speck, index (index)}
				<circle class="makie__speck" cx={speck.x} cy={speck.y} r={speck.r} />
			{/each}
		</pattern>
	</defs>

	<circle class="makie__rim" r="1345" />

	<g class="makie__dial" style={`transform: rotate(${turn}rad)`}>
		{#each periods as face (face.period.zodiacSign)}
			{@const p = face.period}
			{@const edge = p.solarTime === 'sunrise' || p.solarTime === 'sunset'}
			<path
				class="makie__field"
				class:makie__field--edge={edge}
				d={annulus(face.start, face.end, INNER, OUTER)}
			/>
			{#if !edge}
				<path
					d={annulus(face.start, face.end, INNER, OUTER)}
					fill={face.isDay
						? 'url(#makie-dust)'
						: `url(#makie-waves-${p.zodiacSign})`}
					class={face.isDay ? 'makie__dust' : 'makie__waves'}
				/>
			{/if}
		{/each}

		{#each periods as face (face.period.zodiacSign)}
			{@const p = face.period}
			{@const [cx, cy] = polar(face.mid, 640)}

			<path class="makie__line" d={radialLine(face.start, INNER, OUTER)} />
			<path
				class="makie__line makie__line--fine"
				d={radialLine(face.start + 0.012, INNER + 20, OUTER - 20)}
			/>
			<path
				class="makie__line makie__line--fine"
				d={radialLine(face.start - 0.012, INNER + 20, OUTER - 20)}
			/>

			<path
				id={`makie-solar-${p.zodiacSign}`}
				d={textArc(face.start, face.end, 1088, turn)}
				fill="none"
			/>
			<path
				id={`makie-kanji-${p.zodiacSign}`}
				d={textArc(face.start, face.end, 920, turn)}
				fill="none"
			/>
			<path
				id={`makie-sign-${p.zodiacSign}`}
				d={textArc(face.start, face.end, 800, turn)}
				fill="none"
			/>
			<path
				id={`makie-numeral-${p.zodiacSign}`}
				d={textArc(face.start, face.end, 720, turn)}
				fill="none"
			/>
			<path
				id={`makie-strikes-${p.zodiacSign}`}
				d={textArc(face.start, face.end, 640, turn)}
				fill="none"
			/>

			<text class="makie__solar">
				<textPath href={`#makie-solar-${p.zodiacSign}`} startOffset="50%">
					{solarTimeLabel[p.solarTime as SolarTimeKey]()}
				</textPath>
			</text>
			<text class="makie__kanji">
				<textPath href={`#makie-kanji-${p.zodiacSign}`} startOffset="50%">
					{p.zodiacSymbol}
				</textPath>
			</text>
			<text class="makie__sign">
				<textPath href={`#makie-sign-${p.zodiacSign}`} startOffset="50%">
					{zodiacLabel[p.zodiacSign as ZodiacSign]()}
				</textPath>
			</text>
			<text class="makie__numeral">
				<textPath href={`#makie-numeral-${p.zodiacSign}`} startOffset="50%">
					{p.japaneseNumeral}
				</textPath>
			</text>
			<circle class="makie__coin" {cx} {cy} r="34" />
			<text class="makie__strikes">
				<textPath href={`#makie-strikes-${p.zodiacSign}`} startOffset="50%">
					{p.strikes}
				</textPath>
			</text>
		{/each}

		<circle class="makie__ring" r={INNER} />
		<circle class="makie__ring" r={OUTER} />
		<circle class="makie__ring makie__ring--fine" r={OUTER + 22} />
		<circle class="makie__ring makie__ring--fine" r={1325} />

		{#each Array(24) as _, hour (hour)}
			{@const a0 = secondsToAngle(hour * 3600)}
			{@const a1 = secondsToAngle((hour + 1) * 3600)}
			<path class="makie__line" d={radialLine(a0, OUTER + 22, OUTER + 62)} />
			<path
				class="makie__line makie__line--fine"
				d={radialLine((a0 + a1) / 2, OUTER + 22, OUTER + 40)}
			/>
			<path
				id={`makie-hour-${hour}`}
				d={textArc(a0 - 0.13, a0 + 0.13, 1262, turn)}
				fill="none"
			/>
			<text class="makie__hour">
				<textPath href={`#makie-hour-${hour}`} startOffset="50%">
					{hour}
				</textPath>
			</text>
		{/each}
	</g>

	<path class="makie__pointer" d="M 0 -1360 L 44 -1440 Q 0 -1500 -44 -1440 Z" />
	<path class="makie__pointer" d="M 0 -1130 L 22 -1170 L -22 -1170 Z" />

	<circle class="makie__boss" r="430" />
	<circle class="makie__ring makie__ring--fine" r="400" />
	<text class="makie__time" y="-10">{format(time, 'HH:mm')}</text>
	<text class="makie__seconds" y="120">{format(time, 'ss')}</text>
</svg>

<style lang="scss">
	.makie {
		width: 100%;
		height: 100%;
		font-family: 'Zen Antique Soft', serif;

		text {
			fill: var(--makie-gold);
			text-anchor: middle;
			dominant-baseline: central;
		}

		&__rim {
			fill: var(--makie-face);
			stroke: var(--makie-gold);
			stroke-width: 6;
		}

		&__field {
			fill: var(--makie-face);

			&--edge {
				fill: var(--makie-red);
			}
		}

		&__waves {
			opacity: var(--makie-pattern-opacity);
		}

		&__wave {
			fill: var(--makie-face);
			stroke: var(--makie-pattern);
			stroke-width: 3;
		}

		&__dust {
			opacity: calc(var(--makie-pattern-opacity) * 1.2);
		}

		&__speck {
			fill: var(--makie-pattern);
		}

		&__line {
			stroke: var(--makie-gold);
			stroke-width: 6;
			fill: none;

			&--fine {
				stroke-width: 2.5;
				opacity: 0.6;
			}
		}

		&__ring {
			fill: none;
			stroke: var(--makie-gold);
			stroke-width: 6;

			&--fine {
				stroke-width: 2.5;
				opacity: 0.7;
			}
		}

		&__solar {
			font-family: 'Pinyon Script', 'Zen Antique Soft', cursive;
			font-size: 54px;
		}

		&__kanji {
			font-size: 150px;
		}

		&__sign {
			font-family: 'Pinyon Script', 'Zen Antique Soft', cursive;
			font-size: 50px;
			opacity: 0.85;
		}

		&__numeral {
			font-size: 72px;
		}

		&__coin {
			fill: none;
			stroke: var(--makie-gold);
			stroke-width: 3;
		}

		&__strikes {
			font-size: 40px;
		}

		&__hour {
			font-size: 44px;
			opacity: 0.85;
		}

		&__pointer {
			fill: var(--makie-gold);
		}

		&__boss {
			fill: var(--page-bg-color);
			stroke: var(--makie-gold);
			stroke-width: 6;
		}

		&__time {
			font-size: 140px;
		}

		&__seconds {
			font-size: 50px;
			opacity: 0.6;
		}
	}
</style>
