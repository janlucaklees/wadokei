<script lang="ts">
	import { getDayBorders } from '../lib/dayBoundary';
	import DayBoundaryPicker from './DayBoundaryPicker.svelte';

	export let time: Date;
	export let latitude: number;
	export let longitude: number;

	// Recompute once a minute, not on every clock tick.
	$: minute = Math.floor(time.getTime() / 60_000);
	$: borders = getDayBorders(
		new Date(minute * 60_000),
		latitude,
		longitude,
		'sun-depression',
	);
	$: dawnGap = Math.round(
		(borders.sunrise.getTime() - borders.dawn.getTime()) / 60_000,
	);
	$: duskGap = Math.round(
		(borders.dusk.getTime() - borders.sunset.getTime()) / 60_000,
	);
	$: hasTimes =
		!Number.isNaN(borders.sunrise.getTime()) &&
		!Number.isNaN(borders.sunset.getTime());

	function formatTime(date: Date): string {
		return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
	}
</script>

<article class="about">
	<h2 id="about">Time that stretches with the sun</h2>

	<p class="about__lead">
		For most of the Edo period (1603–1868), Japan did not divide the day into 24
		equal hours. Daytime was cut into six equal periods, and so was the night.
		In summer a daytime period could last well over two hours, a night period
		barely more than one; in winter it was the other way round. This clock shows
		that system for the place you are in.
	</p>

	<h3>Reading the clock</h3>
	<p>
		Each period carries an animal of the Chinese zodiac and a number. The
		numbers count down from nine to four, once through the day and once through
		the night: that was how many times the temple bell struck. Noon is the
		period of the Horse (午, 九), midnight that of the Rat (子, 九). The two
		periods marked 六 (six) open the day and the night. The first is called
		<em>ake-mutsu</em> (明六つ, "dawn six"), the second <em>kure-mutsu</em> (暮六つ,
		"dusk six").
	</p>

	<h3 id="day-boundary">Where does the day begin?</h3>
	<p>
		Not at sunrise. Ake-mutsu was struck in the dawn, while the sun was still
		below the horizon, and kure-mutsu in the dusk, after the sun had set. One
		account gives a rule of thumb: it is day as soon as you can make out the
		lines in the palm of your hand. Another describes dusk as the moment you can
		no longer tell faces apart, roughly half an hour after sunset. Today this
		would be called civil twilight.
	</p>
	<p>
		The calendar makers needed something more exact, and their rule changed over
		time:
	</p>
	<ul>
		<li>
			<strong>Until 1798</strong>, the almanacs placed the border a fixed 2.5
			<em>koku</em> before sunrise and after sunset. A koku was a hundredth of a day,
			so this comes to 36 minutes, counted from the moment the centre of the sun touches
			the horizon. At the equinox the "day" between the two sixes thus lasted 55 koku
			(13.2 hours) instead of 50.
		</li>
		<li>
			<strong>From 1798</strong>, with the Kansei calendar, the astronomer
			Takahashi Yoshitoki replaced the fixed time with an angle. The day begins
			when the centre of the sun stands 7°21′40″ (about 7.36°) below the
			horizon. He calibrated the angle so that it gave exactly the old 36
			minutes at Kyoto on the equinox. (The calendar itself prints 7°21′36″; the
			few seconds of arc come from rounding.) The rule stayed in force until
			1871; in 1873 Japan switched to equal hours.
		</li>
	</ul>
	<p>
		The switch made sense: how bright it is depends on how deep the sun is, not
		on how long ago it set. Under the new rule the margin grew to about 3 koku
		(43 minutes) at the solstices. Around the equinox the sun sinks steeply and
		reaches that depth quickly; around the solstices, and the farther north you
		go, it slides down at a shallow angle and takes much longer.
	</p>

	<h3>How much difference does it make?</h3>
	{#if hasTimes}
		<p class="about__today">
			Where you are today, the sun rises at {formatTime(borders.sunrise)}, but
			ake-mutsu falls at {formatTime(borders.dawn)}, {dawnGap} minutes earlier. It
			sets at {formatTime(borders.sunset)}, and kure-mutsu follows at
			{formatTime(borders.dusk)}, {duskGap} minutes later.
			{#if borders.usedFallback}
				Tonight the sun does not sink 7.36° below the horizon at all, so the
				clock falls back to the 36 minutes.
			{/if}
		</p>
	{/if}
	<p>
		In Edo itself, today's Tokyo, the gap was 32 to 38 minutes at each end of
		the day. In Germany, at about 52° north, it is much larger:
	</p>
	<div class="about__table">
		<table>
			<thead>
				<tr>
					<th scope="col">At 52° north</th>
					<th scope="col">Dawn and dusk gap</th>
					<th scope="col">One day period</th>
					<th scope="col">One night period</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<th scope="row">Equinox</th>
					<td>43 min</td>
					<td>121 → 136 min</td>
					<td>119 → 104 min</td>
				</tr>
				<tr>
					<th scope="row">Midsummer</th>
					<td>64 min</td>
					<td>167 → 189 min</td>
					<td>73 → 51 min</td>
				</tr>
				<tr>
					<th scope="row">Midwinter</th>
					<td>51 min</td>
					<td>77 → 94 min</td>
					<td>163 → 146 min</td>
				</tr>
			</tbody>
		</table>
	</div>
	<p class="about__note">
		First value: counted from sunrise to sunset. Second: counted from dawn to
		dusk at 7.36°.
	</p>
	<p>
		North of about 59°, around midsummer, the sun never gets 7.36° below the
		horizon: the night stays light. On such nights the clock uses the 36-minute
		rule instead.
	</p>

	<h3>Choose for yourself</h3>
	<p>
		The clock follows the 1798 rule unless you pick another one. Your choice is
		stored only in this browser.
	</p>
	<DayBoundaryPicker name="day-boundary-article" />

	<h3>Clocks that had to be reset</h3>
	<p>
		A mechanical clock ticks evenly, so Japanese clockmakers had to make it
		follow uneven hours. Early clocks had a single balance bar whose weights had
		to be moved twice a day, at dawn and at dusk. From the late 17th century,
		clocks with two balance bars, one for the day and one for the night,
		switched between them automatically. Others kept an even movement and
		instead had movable hour markers on the dial. Either way, someone had to
		adjust them about every 15 days, once for each of the 24 solar terms of the
		year. The most famous exception is Tanaka Hisashige's Myriad Year Clock of
		1851, which changed the length of its hours continuously, with the twilight
		already built in.
	</p>

	<h3>Not everyone agrees</h3>
	<p>
		Some sources, the Seiko Museum among them, say that day and night were
		simply bounded by sunrise and sunset. A study from 1977 suggests that this
		may have been the practice in the early Edo period. For the 18th and 19th
		centuries, though, the almanacs and the astronomers' records clearly count
		from dawn to dusk. How carefully ordinary people set their clocks and how
		precisely the temple bells kept time is not known.
	</p>

	<h3>Sources</h3>
	<ul class="about__sources">
		<li>
			<a
				href="https://eco.mtk.nao.ac.jp/koyomi/wiki/C7F6CCC02FCCEBCCC0A4C8C6FCCAEB.html"
				rel="noreferrer"
				>National Astronomical Observatory of Japan: 夜明と日暮</a
			>
		</li>
		<li>
			<a
				href="https://eco.mtk.nao.ac.jp/koyomi/wiki/C3EBCCEBA4CEB9EFBFF4.html"
				rel="noreferrer"
				>National Astronomical Observatory of Japan: 昼夜の刻数</a
			>
		</li>
		<li>
			<a
				href="https://utcp.c.u-tokyo.ac.jp/publications/pdf/CollectionUTCP6_Hashimoto_02.pdf"
				rel="noreferrer"
				>Takehiko Hashimoto, University of Tokyo: on Tanaka Hisashige's clock
				(PDF)</a
			>
		</li>
		<li>
			<a
				href="https://www.jstage.jst.go.jp/article/jgeography1889/86/5/86_5_273/_article"
				rel="noreferrer">Hoyanagi, Journal of Geography, 1977</a
			>
		</li>
		<li>
			<a
				href="https://museum.seiko.co.jp/en/knowledge/relation_16/"
				rel="noreferrer">Seiko Museum: the Edo time system</a
			>
		</li>
		<li>
			<a
				href="https://museum.seiko.co.jp/en/collections/traditional_Japanese_clock/"
				rel="noreferrer">Seiko Museum: traditional Japanese clocks</a
			>
		</li>
		<li>
			<a href="https://ja.wikipedia.org/wiki/和時計" rel="noreferrer"
				>Wikipedia (Japanese): 和時計</a
			>
		</li>
	</ul>
</article>

<style lang="scss">
	.about {
		box-sizing: border-box;
		max-width: 40rem;
		margin: 0 auto;
		padding: 2rem 1.25rem 6rem;
		text-align: left;
		font-size: 1.05rem;
		line-height: 1.65;

		h2 {
			margin: 0 0 1rem;
			font-family: 'Zen Antique Soft', serif;
			font-size: 2rem;
			font-weight: normal;
			line-height: 1.25;
		}

		h3 {
			margin: 2.25rem 0 0.5rem;
			font-family: 'Zen Antique Soft', serif;
			font-size: 1.35rem;
			font-weight: normal;
		}

		p,
		ul {
			margin: 0.75rem 0;
		}

		li {
			margin: 0.4rem 0;
		}

		a {
			color: inherit;
		}

		&__lead {
			font-size: 1.15rem;
		}

		&__today {
			padding: 0.75rem 1rem;
			border-left: 3px solid var(--period-sunrise-bg-color);
			background-color: color-mix(in srgb, var(--line-color) 12%, transparent);
		}

		&__table {
			overflow-x: auto;

			table {
				width: 100%;
				border-collapse: collapse;
				font-size: 0.95rem;
			}

			th,
			td {
				padding: 0.4rem 0.5rem;
				border-bottom: 1px solid
					color-mix(in srgb, var(--line-color) 40%, transparent);
				text-align: left;
				vertical-align: top;
			}

			td {
				white-space: nowrap;
			}

			thead th {
				font-weight: 600;
			}
		}

		&__note {
			font-size: 0.85rem;
			opacity: 0.75;
		}

		&__sources {
			font-size: 0.9rem;
		}
	}
</style>
