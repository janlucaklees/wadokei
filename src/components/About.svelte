<script lang="ts">
	import { getDayBorders } from '../lib/dayBoundary';
	import { getLocale } from '../lib/i18n';
	import AboutDe from './about/AboutDe.svelte';
	import AboutEn from './about/AboutEn.svelte';
	import AboutJa from './about/AboutJa.svelte';
	import type { TodayFigures } from './about/todayFigures';

	export let time: Date;
	export let latitude: number;
	export let longitude: number;

	const articles = { en: AboutEn, de: AboutDe, ja: AboutJa };
	// Switching the language reloads the page, so the locale is fixed here.
	const locale = getLocale();

	// Recompute once a minute, not on every clock tick.
	$: minute = Math.floor(time.getTime() / 60_000);
	$: borders = getDayBorders(
		new Date(minute * 60_000),
		latitude,
		longitude,
		'sun-depression',
	);
	$: today = toFigures(borders, locale);

	function toFigures(
		b: ReturnType<typeof getDayBorders>,
		locale: string,
	): TodayFigures | null {
		if (Number.isNaN(b.sunrise.getTime()) || Number.isNaN(b.sunset.getTime()))
			return null;
		const format = (date: Date): string =>
			date.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
		return {
			sunrise: format(b.sunrise),
			dawn: format(b.dawn),
			sunset: format(b.sunset),
			dusk: format(b.dusk),
			dawnGap: Math.round((b.sunrise.getTime() - b.dawn.getTime()) / 60_000),
			duskGap: Math.round((b.dusk.getTime() - b.sunset.getTime()) / 60_000),
			usedFallback: b.usedFallback,
		};
	}
</script>

<article class="about">
	<svelte:component this={articles[locale]} {today} />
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

		:global {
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

			.about__lead {
				font-size: 1.15rem;
			}

			.about__today {
				padding: 0.75rem 1rem;
				border-left: 3px solid var(--period-sunrise-bg-color);
				background-color: color-mix(
					in srgb,
					var(--line-color) 12%,
					transparent
				);
			}

			.about__table {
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

			.about__note {
				font-size: 0.85rem;
				opacity: 0.75;
			}

			.about__sources {
				font-size: 0.9rem;
			}
		}
	}
</style>
