<script lang="ts">
	import DayBoundaryPicker from '../DayBoundaryPicker.svelte';
	import type { TodayFigures } from './todayFigures';

	export let today: TodayFigures | null;
</script>

<h2 id="about">Time that stretches with the sun</h2>

<p class="about__lead">
	Throughout the Edo period (1603–1868), Japan did not divide the day into 24
	equal hours. Daytime was cut into six equal periods, and so was the night. In
	summer a daytime period could last well over two hours, a night period barely
	more than one; in winter it was the other way round. This clock shows that
	system for the place you are in.
</p>

<h3>Reading the clock</h3>
<p>
	Each period carries an animal of the Chinese zodiac and a number. The numbers
	count down from nine to four twice a day, starting at noon and again at
	midnight: that was how many times the temple bell struck. Noon is the period
	of the Horse (午, 九), midnight that of the Rat (子, 九). The two periods
	marked 六 (six) open the day and the night. The first is called
	<em>ake-mutsu</em> (明六つ, "dawn six"), the second <em>kure-mutsu</em> (暮六つ,
	"dusk six").
</p>

<h3 id="day-boundary">Where does the day begin?</h3>
<p>
	Not at sunrise. Ake-mutsu was struck in the dawn, while the sun was still
	below the horizon, and kure-mutsu in the dusk, after the sun had set. One
	account gives a rule of thumb: it is day as soon as you can make out the three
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
		so this comes to 36 minutes, counted from the moment the centre of the sun crosses
		the horizon. At the equinox the "day" between the two sixes thus lasted 55 koku
		(13.2 hours) instead of 50.
	</li>
	<li>
		<strong>From 1798</strong>, with the Kansei calendar (the almanacs applied
		it from 1799), the astronomer Takahashi Yoshitoki replaced the fixed time
		with an angle. The day begins when the centre of the sun stands about
		7°21′40″ (7.36°) below the horizon. He chose the angle so that it gave
		exactly the old 36 minutes at Kyoto on the equinox. The calendar's treatise
		writes it as 7.36°, which is 7°21′36″; recomputed from Kyoto's latitude it
		comes to 7°21′41″, and the 7°21′40″ used today rests on a slightly different
		figure for that latitude. The rule stayed in force until the calendar reform
		at the end of 1872; on 1 January 1873 Japan switched to equal hours.
	</li>
</ul>
<p>
	The switch made sense: how bright it is depends on how deep the sun is, not on
	how long ago it set. Under the new rule the margin grew to about 3 koku
	(around 40 to 43 minutes) at the solstices. Around the equinox the sun sinks
	steeply and reaches that depth quickly; around the solstices, and the farther
	north you go, it slides down at a shallow angle and takes much longer.
</p>

<h3>How much difference does it make?</h3>
{#if today}
	<p class="about__today">
		Where you are today, the sun rises at {today.sunrise}, but ake-mutsu falls
		at {today.dawn}, {today.dawnGap} minutes earlier. It sets at {today.sunset},
		and kure-mutsu follows at {today.dusk}, {today.duskGap} minutes later.
		{#if today.usedFallback}
			Tonight the sun does not sink 7.36° below the horizon at all, so the clock
			falls back to the 36 minutes.
		{/if}
	</p>
{/if}
<p>
	In Edo itself, today's Tokyo, the gap was 32 to 38 minutes at each end of the
	day, measured from the visible sunrise and sunset. In Germany, at about 52°
	north, it is much larger:
</p>
<div class="about__table">
	<table>
		<thead>
			<tr>
				<th scope="col">At 52° north</th>
				<th scope="col">Gap to visible sunrise and sunset</th>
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
	First value: counted from sunrise to sunset. Second: counted from dawn to dusk
	at 7.36°.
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
	A mechanical clock ticks evenly, so Japanese clockmakers had to make it follow
	uneven hours. Early clocks had a single balance bar whose weights had to be
	moved twice a day, at dawn and at dusk. From the late 17th century, clocks
	with two balance bars, one for the day and one for the night, switched between
	them automatically. Others kept an even movement and instead had movable hour
	markers on the dial. Either way, someone had to adjust them about every 15
	days, once for each of the 24 solar terms of the year. The most famous
	exception is Tanaka Hisashige's Myriad Year Clock of 1851, which changed the
	length of its hours continuously, with the twilight already built in.
</p>

<h3>Not everyone agrees</h3>
<p>
	Some sources, the Seiko Museum among them, say that day and night were simply
	bounded by sunrise and sunset. A study from 1977 suggests that this may have
	been the practice in the early Edo period. For the 18th and 19th centuries,
	though, the almanacs and the astronomers' records clearly count from dawn to
	dusk. We found no source on how carefully ordinary people set their clocks or
	how precisely the temple bells kept time.
</p>

<h3>Sources</h3>
<ul class="about__sources">
	<li>
		<a
			href="https://eco.mtk.nao.ac.jp/koyomi/wiki/C7F6CCC02FCCEBCCC0A4C8C6FCCAEB.html"
			rel="noreferrer">National Astronomical Observatory of Japan: 夜明と日暮</a
		>
	</li>
	<li>
		<a
			href="https://eco.mtk.nao.ac.jp/koyomi/wiki/C3EBCCEBA4CEB9EFBFF4.html"
			rel="noreferrer">National Astronomical Observatory of Japan: 昼夜の刻数</a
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
