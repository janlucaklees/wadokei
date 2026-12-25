export type Language = 'en' | 'de' | 'ja';

export const LANGUAGES: ReadonlyArray<{ code: Language; short: string }> = [
	{ code: 'en', short: 'EN' },
	{ code: 'de', short: 'DE' },
	{ code: 'ja', short: '日本語' },
];

export function isLanguage(value: unknown): value is Language {
	return LANGUAGES.some(({ code }) => code === value);
}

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
