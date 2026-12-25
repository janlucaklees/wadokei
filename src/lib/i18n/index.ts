import { derived, type Readable } from 'svelte/store';

import { settings } from '../settings';
import de from './de';
import en from './en';
import ja from './ja';
import { detectLanguage, type Language } from './languages';
import type { Messages } from './messages';

export { LANGUAGES, detectLanguage, type Language } from './languages';

const messages: Record<Language, Messages> = { en, de, ja };

export const language: Readable<Language> = derived(
	settings,
	($settings) => $settings.language ?? detectLanguage(),
);

export const t: Readable<Messages> = derived(
	language,
	($language) => messages[$language],
);
