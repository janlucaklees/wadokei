<script lang="ts">
	import DayBoundaryPicker from '../DayBoundaryPicker.svelte';
	import type { TodayFigures } from './todayFigures';

	export let today: TodayFigures | null;
</script>

<h2 id="about">Zeit, die sich mit der Sonne dehnt</h2>

<p class="about__lead">
	Die ganze Edo-Zeit hindurch (1603–1868) teilte Japan den Tag nicht in 24
	gleich lange Stunden. Der helle Tag wurde in sechs gleiche Abschnitte geteilt,
	die Nacht ebenso. Im Sommer konnte ein Tagesabschnitt deutlich über zwei
	Stunden dauern, ein Nachtabschnitt kaum mehr als eine; im Winter war es
	umgekehrt. Diese Uhr zeigt dieses System für den Ort, an dem du bist.
</p>

<h3>Die Uhr lesen</h3>
<p>
	Jeder Abschnitt trägt ein Tier des chinesischen Tierkreises und eine Zahl. Die
	Zahlen zählen zweimal am Tag von neun bis vier herunter, ab Mittag und wieder
	ab Mitternacht: So oft schlug die Tempelglocke. Mittag ist der Abschnitt des
	Pferdes (午, 九), Mitternacht der der Ratte (子, 九). Die beiden mit 六
	(sechs) markierten Abschnitte eröffnen den Tag und die Nacht. Der erste heißt
	<em>ake-mutsu</em> (明六つ, „Sechs der Morgendämmerung“), der zweite
	<em>kure-mutsu</em> (暮六つ, „Sechs der Abenddämmerung“).
</p>

<h3 id="day-boundary">Wo beginnt der Tag?</h3>
<p>
	Nicht bei Sonnenaufgang. Ake-mutsu schlug in der Morgendämmerung, solange die
	Sonne noch unter dem Horizont stand, und kure-mutsu in der Abenddämmerung,
	nachdem die Sonne untergegangen war. Eine Quelle nennt eine Faustregel: Es ist
	Tag, sobald man die drei Linien in der Handfläche erkennen kann. Eine andere
	beschreibt die Abenddämmerung als den Moment, in dem man Gesichter nicht mehr
	unterscheiden kann, etwa eine halbe Stunde nach Sonnenuntergang. Heute spricht
	man von bürgerlicher Dämmerung.
</p>
<p>
	Die Kalendermacher brauchten etwas Genaueres, und ihre Regel änderte sich mit
	der Zeit:
</p>
<ul>
	<li>
		<strong>Bis 1798</strong> legten die Kalender die Grenze auf feste 2,5
		<em>koku</em> vor Sonnenaufgang und nach Sonnenuntergang. Ein koku war ein Hundertstel
		eines Tages, das ergibt also 36 Minuten, gezählt ab dem Moment, in dem die Mitte
		der Sonne den Horizont überschreitet. Zur Tagundnachtgleiche dauerte der „Tag“
		zwischen den beiden Sechsen damit 55 koku (13,2 Stunden) statt 50.
	</li>
	<li>
		<strong>Ab 1798</strong>, mit dem Kansei-Kalender (die Kalender wandten ihn
		ab 1799 an), ersetzte der Astronom Takahashi Yoshitoki die feste Zeit durch
		einen Winkel. Der Tag beginnt, wenn die Mitte der Sonne etwa 7°21′40″
		(7,36°) unter dem Horizont steht. Er wählte den Winkel so, dass er in Kyoto
		zur Tagundnachtgleiche genau die alten 36 Minuten ergab. Die Abhandlung zum
		Kalender schreibt ihn als 7,36°, also 7°21′36″; aus der Breite von Kyoto
		nachgerechnet ergeben sich 7°21′41″, und die heute verwendeten 7°21′40″
		beruhen auf einem leicht abweichenden Wert für diese Breite. Die Regel galt
		bis zur Kalenderreform Ende 1872; am 1. Januar 1873 stellte Japan auf gleich
		lange Stunden um.
	</li>
</ul>
<p>
	Der Wechsel war sinnvoll: Wie hell es ist, hängt davon ab, wie tief die Sonne
	steht, nicht davon, wie lange sie schon untergegangen ist. Nach der neuen
	Regel wuchs der Abstand in der Zeit der Sonnenwenden auf etwa 3 koku (rund 40
	bis 43 Minuten). Um die Tagundnachtgleiche sinkt die Sonne steil und erreicht
	diese Tiefe schnell; um die Sonnenwenden, und je weiter man nach Norden kommt,
	gleitet sie flach hinab und braucht viel länger.
</p>

<h3>Wie viel macht das aus?</h3>
{#if today}
	<p class="about__today">
		Wo du heute bist, geht die Sonne um {today.sunrise} auf, ake-mutsu ist aber schon
		um {today.dawn}, {today.dawnGap} Minuten früher. Sie geht um {today.sunset}
		unter, und kure-mutsu folgt um {today.dusk}, {today.duskGap} Minuten später.
		{#if today.usedFallback}
			Heute Nacht sinkt die Sonne gar nicht 7,36° unter den Horizont, deshalb
			nimmt die Uhr stattdessen die 36 Minuten.
		{/if}
	</p>
{/if}
<p>
	In Edo selbst, dem heutigen Tokio, betrug der Abstand an jedem Ende des Tages
	32 bis 38 Minuten, gemessen ab dem sichtbaren Sonnenauf- und -untergang. In
	Deutschland, auf etwa 52° Nord, ist er viel größer:
</p>
<div class="about__table">
	<table>
		<thead>
			<tr>
				<th scope="col">Auf 52° Nord</th>
				<th scope="col">Abstand zum sichtbaren Sonnenauf- und -untergang</th>
				<th scope="col">Ein Tagesabschnitt</th>
				<th scope="col">Ein Nachtabschnitt</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<th scope="row">Tagundnachtgleiche</th>
				<td>43 Min.</td>
				<td>121 → 136 Min.</td>
				<td>119 → 104 Min.</td>
			</tr>
			<tr>
				<th scope="row">Sommersonnenwende</th>
				<td>64 Min.</td>
				<td>167 → 189 Min.</td>
				<td>73 → 51 Min.</td>
			</tr>
			<tr>
				<th scope="row">Wintersonnenwende</th>
				<td>51 Min.</td>
				<td>77 → 94 Min.</td>
				<td>163 → 146 Min.</td>
			</tr>
		</tbody>
	</table>
</div>
<p class="about__note">
	Erster Wert: gezählt von Sonnenaufgang bis Sonnenuntergang. Zweiter: gezählt
	von Morgen- bis Abenddämmerung bei 7,36°.
</p>
<p>
	Nördlich von etwa 59° kommt die Sonne um die Sommersonnenwende nie 7,36° unter
	den Horizont: Die Nacht bleibt hell. In solchen Nächten nimmt die Uhr
	stattdessen die 36-Minuten-Regel.
</p>

<h3>Entscheide selbst</h3>
<p>
	Die Uhr folgt der Regel von 1798, solange du keine andere wählst. Deine Wahl
	wird nur in diesem Browser gespeichert.
</p>
<DayBoundaryPicker name="day-boundary-article" />

<h3>Uhren, die nachgestellt werden mussten</h3>
<p>
	Eine mechanische Uhr tickt gleichmäßig, also mussten japanische Uhrmacher sie
	ungleichen Stunden folgen lassen. Frühe Uhren hatten einen einzigen
	Waagbalken, dessen Gewichte zweimal am Tag versetzt werden mussten, in der
	Morgen- und in der Abenddämmerung. Ab dem späten 17. Jahrhundert schalteten
	Uhren mit zwei Waagbalken, einem für den Tag und einem für die Nacht,
	selbsttätig zwischen ihnen um. Andere behielten ein gleichmäßiges Werk und
	hatten stattdessen verschiebbare Stundenmarken auf dem Zifferblatt. So oder so
	musste sie jemand etwa alle 15 Tage anpassen, einmal für jeden der 24
	Jahresteile nach dem Sonnenlauf (sekki). Die berühmteste Ausnahme ist Tanaka
	Hisashiges Zehntausendjahresuhr (Mannen-dokei) von 1851, die die Länge ihrer
	Stunden stufenlos veränderte, mit der Dämmerung schon eingebaut.
</p>

<h3>Nicht alle sind sich einig</h3>
<p>
	Manche Quellen, darunter das Seiko-Museum, sagen, Tag und Nacht seien einfach
	durch Sonnenaufgang und Sonnenuntergang begrenzt gewesen. Eine Studie von 1977
	legt nahe, dass das in der frühen Edo-Zeit so gehandhabt worden sein könnte.
	Für das 18. und 19. Jahrhundert zählen die Kalender und die Aufzeichnungen der
	Astronomen aber eindeutig von Dämmerung zu Dämmerung. Wie sorgfältig
	gewöhnliche Leute ihre Uhren stellten und wie pünktlich die Tempelglocken
	schlugen, dazu haben wir keine Quelle gefunden.
</p>

<h3>Quellen</h3>
<ul class="about__sources">
	<li>
		<a
			href="https://eco.mtk.nao.ac.jp/koyomi/wiki/C7F6CCC02FCCEBCCC0A4C8C6FCCAEB.html"
			rel="noreferrer"
			>Nationales Astronomisches Observatorium Japans: 夜明と日暮</a
		>
	</li>
	<li>
		<a
			href="https://eco.mtk.nao.ac.jp/koyomi/wiki/C3EBCCEBA4CEB9EFBFF4.html"
			rel="noreferrer"
			>Nationales Astronomisches Observatorium Japans: 昼夜の刻数</a
		>
	</li>
	<li>
		<a
			href="https://utcp.c.u-tokyo.ac.jp/publications/pdf/CollectionUTCP6_Hashimoto_02.pdf"
			rel="noreferrer"
			>Takehiko Hashimoto, Universität Tokio: über Tanaka Hisashiges Uhr (PDF,
			Englisch)</a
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
			rel="noreferrer">Seiko-Museum: das Zeitsystem der Edo-Zeit (Englisch)</a
		>
	</li>
	<li>
		<a
			href="https://museum.seiko.co.jp/en/collections/traditional_Japanese_clock/"
			rel="noreferrer"
			>Seiko-Museum: traditionelle japanische Uhren (Englisch)</a
		>
	</li>
	<li>
		<a href="https://ja.wikipedia.org/wiki/和時計" rel="noreferrer"
			>Wikipedia (Japanisch): 和時計</a
		>
	</li>
</ul>
