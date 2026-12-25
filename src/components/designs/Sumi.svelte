<script lang="ts">
	// The "Sumi" face: ink on paper. No coloured wedges: the night is an
	// ink wash that deepens with the sun's depth below the horizon, the
	// periods are parted by brush strokes, the bell strikes are dots.
	import { format } from 'date-fns';

	import {
		solarTimeLabel,
		zodiacLabel,
		type SolarTimeKey,
		type ZodiacSign,
	} from '../../lib/i18n';
	import type { DayBoundary } from '../../lib/dayBoundary';
	import getStartOfDay from '../../lib/getStartOfDay';
	import {
		getFacePeriods,
		getSunAltitudes,
		polar,
		textArc,
		timeToAngle,
		secondsToAngle,
		seededRandom,
		annulus,
	} from '../../lib/designs/face';

	export let time: Date;
	export let latitude: number;
	export let longitude: number;
	export let dayBoundary: DayBoundary;

	const WASH_STEPS = 360;
	const WASH_INNER = 540;
	const WASH_OUTER = 1180;

	$: periods = getFacePeriods(time, latitude, longitude, dayBoundary);
	$: dayStart = getStartOfDay(time).getTime();
	$: altitudes = getSunAltitudes(dayStart, latitude, longitude, WASH_STEPS);
	$: handAngle = timeToAngle(time);

	// How much ink the wash carries at a given sun altitude: none in daylight,
	// full once the sun is 15° down.
	function washOpacity(altitude: number): number {
		return Math.min(1, Math.max(0, -altitude / 15)) ** 0.7;
	}

	function washSlice(index: number): string {
		return annulus(
			secondsToAngle((index / WASH_STEPS) * 86400),
			secondsToAngle(((index + 1.6) / WASH_STEPS) * 86400),
			WASH_INNER,
			WASH_OUTER,
		);
	}

	// In dark mode the day carries a faint pale wash instead.
	function dayOpacity(altitude: number): number {
		return Math.min(1, Math.max(0, (altitude + 4) / 16));
	}

	// The brush circle around the face: a ring whose width swells and
	// thins, open where the brush lifted.
	function enso(radius: number): string {
		const random = seededRandom(7);
		const wobble = [random(), random(), random()];
		const steps = 220;
		const start = 0.35;
		const sweep = Math.PI * 2 - 0.32;
		const outer: Array<string> = [];
		const inner: Array<string> = [];
		for (let index = 0; index <= steps; index++) {
			const f = index / steps;
			const angle = start + f * sweep;
			const envelope = Math.min(1, f * 9) * Math.min(1, (1 - f) * 3.5);
			const width =
				envelope *
				(26 +
					9 * Math.sin(angle * 3 + wobble[0] * 6) +
					6 * Math.sin(angle * 7 + wobble[1] * 6));
			const drift = 10 * Math.sin(angle * 2 + wobble[2] * 6);
			const [ox, oy] = polar(angle, radius + drift + width / 2);
			const [ix, iy] = polar(angle, radius + drift - width / 2);
			outer.push(`${ox.toFixed(1)} ${oy.toFixed(1)}`);
			inner.unshift(`${ix.toFixed(1)} ${iy.toFixed(1)}`);
		}
		return `M ${outer.join(' L ')} L ${inner.join(' L ')} Z`;
	}

	// A brush stroke along a radius: blunt where the brush lands, a fine
	// tail where it leaves.
	function stroke(
		angle: number,
		r0: number,
		r1: number,
		width: number,
	): string {
		const [ax, ay] = polar(angle, r0);
		const [bx, by] = polar(angle, r1);
		const nx = Math.cos(angle);
		const ny = Math.sin(angle);
		const w = width / 2;
		const mid = r0 + (r1 - r0) * 0.25;
		const [mx, my] = polar(angle, mid);
		return [
			`M ${ax + nx * w * 0.7} ${ay + ny * w * 0.7}`,
			`Q ${mx + nx * w * 1.2} ${my + ny * w * 1.2} ${bx} ${by}`,
			`Q ${mx - nx * w * 1.2} ${my - ny * w * 1.2} ${ax - nx * w * 0.7} ${ay - ny * w * 0.7}`,
			`A ${w * 0.7} ${w * 0.7} 0 0 1 ${ax + nx * w * 0.7} ${ay + ny * w * 0.7}`,
			'Z',
		].join(' ');
	}

	// The bell strikes as dots in rows of three, like the pips of a die.
	function strikeDots(count: number): Array<[number, number]> {
		const rows: Array<number> = [];
		for (let left = count; left > 0; left -= 3) rows.push(Math.min(3, left));
		const gap = 34;
		return rows.flatMap((inRow, row) =>
			Array.from({ length: inRow }, (_, column): [number, number] => [
				(column - (inRow - 1) / 2) * gap,
				(row - (rows.length - 1) / 2) * gap,
			]),
		);
	}

	const ensoPath = enso(1225);
</script>

<svg class="sumi" viewBox="-1510 -1510 3020 3020" role="img">
	<defs>
		<!-- The wash: edges that bleed into the paper and a grain where the
		     ink settled unevenly. -->
		<filter id="sumi-bleed" x="-10%" y="-10%" width="120%" height="120%">
			<feTurbulence
				type="fractalNoise"
				baseFrequency="0.012"
				numOctaves="3"
				seed="4"
				result="warp"
			/>
			<feDisplacementMap
				in="SourceGraphic"
				in2="warp"
				scale="70"
				result="moved"
			/>
			<feGaussianBlur in="moved" stdDeviation="5" result="soft" />
			<feTurbulence
				type="fractalNoise"
				baseFrequency="0.08"
				numOctaves="2"
				seed="9"
				result="grain"
			/>
			<feColorMatrix
				in="grain"
				type="matrix"
				values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.9 0 0 0 1.3"
				result="grainAlpha"
			/>
			<feComposite in="soft" in2="grainAlpha" operator="in" />
		</filter>
		<!-- Brush lettering and strokes: ragged edges and a soft halo where
		     the ink ran into the fibres. -->
		<filter id="sumi-ink" x="-20%" y="-20%" width="140%" height="140%">
			<feTurbulence
				type="fractalNoise"
				baseFrequency="0.06"
				numOctaves="2"
				seed="2"
				result="noise"
			/>
			<feDisplacementMap
				in="SourceGraphic"
				in2="noise"
				scale="8"
				result="rough"
			/>
			<feGaussianBlur in="rough" stdDeviation="2.5" result="halo" />
			<feComponentTransfer in="halo" result="faintHalo">
				<feFuncA type="linear" slope="0.45" />
			</feComponentTransfer>
			<feMerge>
				<feMergeNode in="faintHalo" />
				<feMergeNode in="rough" />
			</feMerge>
		</filter>
	</defs>

	<g class="sumi__day-wash" filter="url(#sumi-bleed)">
		{#each altitudes as altitude, index (index)}
			{@const day = dayOpacity(altitude)}
			{#if day > 0.01}
				<path d={washSlice(index)} fill-opacity={day * 0.1} />
			{/if}
		{/each}
	</g>

	<g class="sumi__wash" filter="url(#sumi-bleed)">
		{#each altitudes as altitude, index (index)}
			{@const opacity = washOpacity(altitude)}
			{#if opacity > 0.01}
				<path d={washSlice(index)} fill-opacity={opacity} />
			{/if}
		{/each}
	</g>

	<path class="sumi__enso" d={ensoPath} filter="url(#sumi-ink)" />

	{#each Array(24) as _, hour (hour)}
		{@const angle = secondsToAngle(hour * 3600)}
		{@const [dx, dy] = polar(angle, 1290)}
		{@const [nx, ny] = polar(angle, 1385)}
		<circle class="sumi__hour-dot" cx={dx} cy={dy} r={hour % 6 === 0 ? 9 : 5} />
		<text class="sumi__hour" x={nx} y={ny}>{hour}</text>
	{/each}

	{#each periods as face (face.period.zodiacSign)}
		{@const p = face.period}
		{@const [kx, ky] = polar(face.mid, 960)}
		{@const [sx, sy] = polar(face.mid, 835)}
		{@const [nx, ny] = polar(face.mid, 720)}
		{@const [dx, dy] = polar(face.mid, 625)}
		{@const strikes = Number(p.strikes)}
		{@const boundary =
			face.period.solarTime === 'sunrise' || face.period.solarTime === 'sunset'}

		<path
			class="sumi__stroke"
			filter="url(#sumi-ink)"
			d={stroke(face.start, 560, 1170, boundary ? 26 : 14)}
		/>

		<path
			id={`sumi-solar-${p.zodiacSign}`}
			d={textArc(face.start, face.end, 1110)}
			fill="none"
		/>
		<text class="sumi__solar">
			<textPath href={`#sumi-solar-${p.zodiacSign}`} startOffset="50%">
				{solarTimeLabel[p.solarTime as SolarTimeKey]()}
			</textPath>
		</text>

		<text class="sumi__kanji" x={kx} y={ky} filter="url(#sumi-ink)"
			>{p.zodiacSymbol}</text
		>
		<text class="sumi__sign" x={sx} y={sy}>
			{zodiacLabel[p.zodiacSign as ZodiacSign]()}
		</text>
		<text class="sumi__numeral" x={nx} y={ny} filter="url(#sumi-ink)"
			>{p.japaneseNumeral}</text
		>
		{#each strikeDots(strikes) as [ox, oy], index (index)}
			<circle
				class="sumi__strike"
				cx={dx + ox * 0.62}
				cy={dy + oy * 0.62}
				r="8"
			/>
		{/each}
	{/each}

	<g class="sumi__hand" style={`transform: rotate(${handAngle}rad)`}>
		<path d="M -9 -330 L 0 -1250 L 9 -330 Q 0 -305 -9 -330 Z" />
		<circle cy="-1290" r="22" />
	</g>

	<circle class="sumi__centre" r="300" />
	<text class="sumi__time" y="0">{format(time, 'HH:mm')}</text>
	<text class="sumi__seconds" y="115">{format(time, 'ss')}</text>
</svg>

<style lang="scss">
	.sumi {
		width: 100%;
		height: 100%;
		font-family: 'Zen Antique Soft', serif;

		text {
			fill: var(--font-color);
			text-anchor: middle;
			dominant-baseline: central;
		}

		&__wash {
			opacity: var(--sumi-wash-strength);

			path {
				fill: var(--sumi-wash);
			}
		}

		&__day-wash path {
			fill: var(--sumi-day-wash);
		}

		&__enso {
			fill: var(--font-color);
			opacity: 0.88;
		}

		&__hour-dot {
			fill: var(--font-color);
			opacity: 0.5;
		}

		&__hour {
			font-size: 46px;
			opacity: 0.55;
		}

		&__stroke {
			fill: var(--font-color);
			opacity: 0.8;
		}

		&__solar {
			font-family: 'Pinyon Script', 'Zen Antique Soft', cursive;
			font-size: 60px;
			opacity: 0.8;
		}

		&__kanji {
			font-family: 'Yuji Boku', 'Zen Antique Soft', serif;
			font-size: 175px;
		}

		&__sign {
			font-family: 'Pinyon Script', 'Zen Antique Soft', cursive;
			font-size: 56px;
			opacity: 0.8;
		}

		&__numeral {
			font-family: 'Yuji Boku', 'Zen Antique Soft', serif;
			font-size: 76px;
			opacity: 0.85;
		}

		&__strike {
			fill: var(--sumi-accent);
		}

		&__hand {
			fill: var(--sumi-accent);
		}

		&__centre {
			fill: var(--page-bg-color);
		}

		&__time {
			font-size: 130px;
		}

		&__seconds {
			font-size: 50px;
			opacity: 0.5;
		}
	}
</style>
