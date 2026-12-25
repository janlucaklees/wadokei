// Thin layer over the messages Paraglide compiles from `messages/*.json`
// into `src/paraglide/` (generated, not in git). It maps the clock's own keys
// to message functions, so components need no string-built message names.
import { get } from 'svelte/store';

import { m } from '../paraglide/messages.js';
import {
	defineCustomClientStrategy,
	getLocale,
	isLocale,
	locales,
	setLocale,
	type Locale,
} from '../paraglide/runtime.js';
import type { DayBoundary } from './dayBoundary';
import type { Design, Theme } from './appearance';
import { settings } from './settings';

export { getLocale, locales, m, type Locale };

// Paraglide's own localStorage strategy would also store the locale it found
// in the browser on the first visit, freezing it. This one only reads and
// stores the choice made with the switcher; the strategy list in mise.toml
// puts it first.
let chosen: Locale | null = null;

export function registerLocaleChoice(): void {
	defineCustomClientStrategy('custom-choice', {
		getLocale: () => get(settings).language ?? undefined,
		// Paraglide also calls this when it settles the locale on page load;
		// only a choice from the switcher is stored. It must be stored here,
		// not before setLocale: Paraglide reads the current locale first and
		// skips the reload when it already sees the new one.
		setLocale: (locale) => {
			if (isLocale(locale) && locale === chosen) {
				settings.update((current) => ({ ...current, language: locale }));
			}
		},
	});
}

export function chooseLocale(locale: Locale): void {
	chosen = locale;
	// Stores the choice through the strategy above, then reloads the page.
	void setLocale(locale);
}

export const LOCALE_SHORT: Record<Locale, string> = {
	en: 'EN',
	de: 'DE',
	ja: '日本語',
};

export type SolarTimeKey =
	| 'sunrise'
	| 'morning'
	| 'noon'
	| 'afternoon'
	| 'sunset'
	| 'evening'
	| 'midnight'
	| 'before dawn';

export type ZodiacSign =
	| 'Rat'
	| 'Ox'
	| 'Tiger'
	| 'Rabbit'
	| 'Dragon'
	| 'Snake'
	| 'Horse'
	| 'Goat'
	| 'Monkey'
	| 'Rooster'
	| 'Dog'
	| 'Pig';

export type GeolocationFailure =
	| 'unsupported'
	| 'denied'
	| 'timeout'
	| 'unavailable';

export const solarTimeLabel: Record<SolarTimeKey, () => string> = {
	sunrise: m.solarTime_sunrise,
	morning: m.solarTime_morning,
	noon: m.solarTime_noon,
	afternoon: m.solarTime_afternoon,
	sunset: m.solarTime_sunset,
	evening: m.solarTime_evening,
	midnight: m.solarTime_midnight,
	'before dawn': m.solarTime_beforeDawn,
};

export const zodiacLabel: Record<ZodiacSign, () => string> = {
	Rat: m.zodiac_rat,
	Ox: m.zodiac_ox,
	Tiger: m.zodiac_tiger,
	Rabbit: m.zodiac_rabbit,
	Dragon: m.zodiac_dragon,
	Snake: m.zodiac_snake,
	Horse: m.zodiac_horse,
	Goat: m.zodiac_goat,
	Monkey: m.zodiac_monkey,
	Rooster: m.zodiac_rooster,
	Dog: m.zodiac_dog,
	Pig: m.zodiac_pig,
};

export const dayBoundaryText: Record<
	DayBoundary,
	{ title: () => string; detail: () => string }
> = {
	'sun-depression': {
		title: m.dayBoundary_sunDepression_title,
		detail: m.dayBoundary_sunDepression_detail,
	},
	'fixed-offset': {
		title: m.dayBoundary_fixedOffset_title,
		detail: m.dayBoundary_fixedOffset_detail,
	},
	'sunrise-sunset': {
		title: m.dayBoundary_sunriseSunset_title,
		detail: m.dayBoundary_sunriseSunset_detail,
	},
};

export const geolocationMessage: Record<GeolocationFailure, () => string> = {
	unsupported: m.geolocation_unsupported,
	denied: m.geolocation_denied,
	timeout: m.geolocation_timeout,
	unavailable: m.geolocation_unavailable,
};

export const designText: Record<
	Design,
	{ title: () => string; detail: () => string }
> = {
	makie: { title: m.design_makie_title, detail: m.design_makie_detail },
	sumi: { title: m.design_sumi_title, detail: m.design_sumi_detail },
	sora: { title: m.design_sora_title, detail: m.design_sora_detail },
	classic: { title: m.design_classic_title, detail: m.design_classic_detail },
};

export const themeLabel: Record<Theme, () => string> = {
	light: m.theme_light,
	dark: m.theme_dark,
};
