<script lang="ts">
	// The "Sora" face: the sky itself. A ring coloured by where the sun
	// really stands at every moment of today, from night blue through dawn
	// rose to day blue, with stars where it is dark. The sun or the moon
	// rides on the ring as the hand.
	import { format } from 'date-fns';
	import SunCalc from 'suncalc';

	import {
		solarTimeLabel,
		zodiacLabel,
		type SolarTimeKey,
		type ZodiacSign,
	} from '../../lib/i18n';
	import type { DayBoundary } from '../../lib/dayBoundary';
	import getStartOfDay from '../../lib/getStartOfDay';
	import {
		annulus,
		getFacePeriods,
		getSunAltitudes,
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

	const STEPS = 480;
	const INNER = 880;
	const OUTER = 1200;

	$: periods = getFacePeriods(time, latitude, longitude, dayBoundary);
	$: dayStart = getStartOfDay(time).getTime();
	$: altitudes = getSunAltitudes(dayStart, latitude, longitude, STEPS);
	$: handAngle = timeToAngle(time);
	$: sunAltitude =
		(SunCalc.getPosition(time, latitude, longitude).altitude * 180) / Math.PI;

	// Sky colours by the sun's altitude in degrees.
	const SKY: Array<[number, [number, number, number]]> = [
		[-90, [9, 17, 38]],
		[-18, [12, 22, 48]],
		[-12, [27, 39, 84]],
		[-7, [70, 63, 125]],
		[-3, [176, 98, 128]],
		[0, [238, 146, 98]],
		[4, [246, 196, 128]],
		[10, [150, 196, 226]],
		[30, [96, 164, 218]],
		[90, [70, 146, 210]],
	];

	function skyColour(altitude: number): string {
		for (let index = 1; index < SKY.length; index++) {
			const [a1, c1] = SKY[index];
			if (altitude <= a1) {
				const [a0, c0] = SKY[index - 1];
				const f = (altitude - a0) / (a1 - a0);
				const c = c0.map((v, i) => Math.round(v + (c1[i] - v) * f));
				return `rgb(${c.join(' ')})`;
			}
		}
		return 'rgb(70 146 210)';
	}

	// Takes the altitudes as an argument so the template re-reads them when
	// they change; Svelte does not see a variable read inside a function.
	function altitudeAt(altitudes: Array<number>, angle: number): number {
		const fraction = ((((angle - Math.PI) / (2 * Math.PI)) % 1) + 1) % 1;
		return altitudes[Math.floor(fraction * STEPS) % STEPS];
	}

	const starRandom = seededRandom(3);
	const stars = Array.from({ length: 160 }, () => ({
		angle: starRandom() * Math.PI * 2,
		radius: INNER + 25 + starRandom() * (OUTER - INNER - 50),
		size: 2 + starRandom() * 5,
		glow: 0.4 + starRandom() * 0.6,
	}));

	function radialLine(angle: number, r0: number, r1: number): string {
		const [ax, ay] = polar(angle, r0);
		const [bx, by] = polar(angle, r1);
		return `M ${ax} ${ay} L ${bx} ${by}`;
	}
</script>

<svg class="sora" viewBox="-1510 -1510 3020 3020" role="img">
	<defs>
		<filter id="sora-glow" x="-100%" y="-100%" width="300%" height="300%">
			<feGaussianBlur stdDeviation="22" />
		</filter>
		<mask id="sora-moon">
			<circle r="44" fill="white" />
			<circle cx="20" cy="-14" r="39" fill="black" />
		</mask>
	</defs>

	<g class="sora__sky">
		{#each altitudes as altitude, index (index)}
			<path
				d={annulus(
					secondsToAngle((index / STEPS) * 86400),
					secondsToAngle(((index + 1.5) / STEPS) * 86400),
					INNER,
					OUTER,
				)}
				fill={skyColour(altitude)}
			/>
		{/each}
		{#each stars as star, index (index)}
			{@const altitude = altitudeAt(altitudes, star.angle)}
			{#if altitude < -9}
				{@const [x, y] = polar(star.angle, star.radius)}
				<circle
					class="sora__star"
					cx={x}
					cy={y}
					r={star.size}
					opacity={star.glow * Math.min(1, (-9 - altitude) / 6)}
				/>
			{/if}
		{/each}
	</g>
	<circle class="sora__edge" r={OUTER} />
	<circle class="sora__edge" r={INNER} />

	{#each Array(24) as _, hour (hour)}
		{@const angle = secondsToAngle(hour * 3600)}
		{@const [dx, dy] = polar(angle, 1322)}
		{@const [nx, ny] = polar(angle, 1398)}
		<circle class="sora__hour-dot" cx={dx} cy={dy} r={hour % 6 === 0 ? 8 : 4} />
		<text class="sora__hour" x={nx} y={ny}>{hour}</text>
	{/each}

	{#each periods as face (face.period.zodiacSign)}
		{@const p = face.period}
		{@const light = altitudeAt(altitudes, face.mid) > 1}
		{@const [kx, ky] = polar(face.mid, 1040)}
		{@const [nx, ny] = polar(face.mid, 715)}
		{@const [bx, by] = polar(face.mid, 635)}

		<path class="sora__cut" d={radialLine(face.start, INNER - 2, OUTER + 2)} />
		<path class="sora__tick" d={radialLine(face.start, 560, INNER - 30)} />

		<text class="sora__kanji" class:sora__kanji--light={light} x={kx} y={ky}>
			{p.zodiacSymbol}
		</text>

		<path
			id={`sora-solar-${p.zodiacSign}`}
			d={textArc(face.start, face.end, 1262)}
			fill="none"
		/>
		<text class="sora__solar">
			<textPath href={`#sora-solar-${p.zodiacSign}`} startOffset="50%">
				{solarTimeLabel[p.solarTime as SolarTimeKey]()}
			</textPath>
		</text>

		<path
			id={`sora-sign-${p.zodiacSign}`}
			d={textArc(face.start, face.end, 815)}
			fill="none"
		/>
		<text class="sora__sign">
			<textPath href={`#sora-sign-${p.zodiacSign}`} startOffset="50%">
				{zodiacLabel[p.zodiacSign as ZodiacSign]()}
			</textPath>
		</text>
		<text class="sora__numeral" x={nx} y={ny}>{p.japaneseNumeral}</text>
		<text class="sora__strikes" x={bx} y={by}>{p.strikes}</text>
	{/each}

	<g style={`transform: rotate(${handAngle}rad)`}>
		<line class="sora__hand" x1="0" y1="-430" x2="0" y2={-INNER + 10} />
		{#if sunAltitude > -0.833}
			<circle
				class="sora__sun-glow"
				cy={-OUTER}
				r="70"
				filter="url(#sora-glow)"
			/>
			<circle class="sora__sun" cy={-OUTER} r="44" />
		{:else}
			<g transform={`translate(0 ${-OUTER})`}>
				<circle class="sora__moon-glow" r="64" filter="url(#sora-glow)" />
				<circle class="sora__moon" r="44" mask="url(#sora-moon)" />
			</g>
		{/if}
	</g>

	<text class="sora__time" y="-10">{format(time, 'HH:mm')}</text>
	<text class="sora__seconds" y="125">{format(time, 'ss')}</text>
</svg>

<style lang="scss">
	.sora {
		width: 100%;
		height: 100%;
		font-family:
			system-ui,
			-apple-system,
			'Segoe UI',
			sans-serif;

		text {
			fill: var(--font-color);
			text-anchor: middle;
			dominant-baseline: central;
		}

		&__star {
			fill: #ffffff;
		}

		&__edge {
			fill: none;
			stroke: var(--line-color);
			stroke-width: 3;
			opacity: 0.5;
		}

		&__cut {
			stroke: var(--page-bg-color);
			stroke-width: 12;
		}

		&__tick {
			stroke: var(--line-color);
			stroke-width: 3;
			opacity: 0.6;
		}

		&__hour-dot {
			fill: var(--line-color);
		}

		&__hour {
			font-size: 42px;
			font-weight: 300;
			opacity: 0.6;
		}

		&__kanji {
			font-family: 'Zen Antique Soft', serif;
			font-size: 150px;
		}

		& text#{&}__kanji {
			fill: #f6f3ec;
		}

		& text#{&}__kanji--light {
			fill: #1b2540;
		}

		&__solar {
			font-size: 44px;
			font-weight: 400;
			letter-spacing: 0.04em;
			opacity: 0.8;
		}

		&__sign {
			font-size: 46px;
			font-weight: 300;
			opacity: 0.8;
		}

		&__numeral {
			font-family: 'Zen Antique Soft', serif;
			font-size: 74px;
		}

		&__strikes {
			font-size: 40px;
			font-weight: 300;
			opacity: 0.55;
		}

		&__hand {
			stroke: var(--font-color);
			stroke-width: 6;
			stroke-linecap: round;
		}

		&__sun {
			fill: #ffd98a;
		}

		&__sun-glow {
			fill: #ffc45e;
			opacity: 0.8;
		}

		&__moon {
			fill: #eef0f5;
		}

		&__moon-glow {
			fill: #c8d3ff;
			opacity: 0.35;
		}

		&__time {
			font-size: 190px;
			font-weight: 200;
			letter-spacing: -0.01em;
		}

		&__seconds {
			font-size: 50px;
			font-weight: 300;
			opacity: 0.5;
		}
	}
</style>
