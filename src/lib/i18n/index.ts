import { derived, type Readable } from 'svelte/store';

import { settings } from '../settings';
import de from './de';
import en from './en';
import ja from './ja';
import { isLanguage, type Language } from './languages';
import type { Messages } from './messages';

export { LANGUAGES, type Language } from './languages';

const messages: Record<Language, Messages> = { en, de, ja };

// Without a stored choice, the first browser language the page offers wins.
export function detectLanguage(): Language {
	const preferred =
		typeof navigator === 'undefined'
			? []
			: (navigator.languages ?? [navigator.language]);
	for (const tag of preferred) {
		const base = tag.toLowerCase().split('-')[0];
		if (isLanguage(base)) return base;
	}
	return 'en';
}

export const language: Readable<Language> = derived(
	settings,
	($settings) => $settings.language ?? detectLanguage(),
);

export const t: Readable<Messages> = derived(
	language,
	($language) => messages[$language],
);
