// How the page looks: which clock face is drawn and whether the colours are
// light or dark. Both are stored with the other settings.

export type Design = 'makie' | 'sumi' | 'sora' | 'classic';

export const DESIGNS: ReadonlyArray<Design> = [
	'makie',
	'sumi',
	'sora',
	'classic',
];

export const DEFAULT_DESIGN: Design = 'makie';

export function isDesign(value: unknown): value is Design {
	return DESIGNS.includes(value as Design);
}

// No stored theme means: follow the system's light or dark mode.
export type Theme = 'light' | 'dark';

export const THEMES: ReadonlyArray<Theme> = ['light', 'dark'];

export function isTheme(value: unknown): value is Theme {
	return THEMES.includes(value as Theme);
}
