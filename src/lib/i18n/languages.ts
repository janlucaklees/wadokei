export type Language = 'en' | 'de' | 'ja';

export const LANGUAGES: ReadonlyArray<{ code: Language; name: string }> = [
	{ code: 'en', name: 'English' },
	{ code: 'de', name: 'Deutsch' },
	{ code: 'ja', name: '日本語' },
];

export function isLanguage(value: unknown): value is Language {
	return LANGUAGES.some(({ code }) => code === value);
}
