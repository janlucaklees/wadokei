import { writable, type Writable } from 'svelte/store';

import {
	DEFAULT_DAY_BOUNDARY,
	isDayBoundary,
	type DayBoundary,
} from './dayBoundary';
import { isLocale, type Locale } from '../paraglide/runtime.js';
import {
	DEFAULT_DESIGN,
	isDesign,
	isTheme,
	type Design,
	type Theme,
} from './appearance';
import { isValidCoordinates, type StoredLocation } from './location';

export type Settings = {
	location: StoredLocation | null;
	// Set only by the language switcher; null follows the browser's language.
	language: Locale | null;
	dayBoundary: DayBoundary;
	design: Design;
	// null: follow the system's light or dark mode.
	theme: Theme | null;
};

const STORAGE_KEY = 'wadokei:settings';

const defaultSettings: Settings = {
	location: null,
	language: null,
	dayBoundary: DEFAULT_DAY_BOUNDARY,
	design: DEFAULT_DESIGN,
	theme: null,
};

function readStoredLocation(value: unknown): StoredLocation | null {
	if (typeof value !== 'object' || value === null) return null;

	const { source, latitude, longitude } = value as Record<string, unknown>;
	if (source !== 'browser' && source !== 'manual') return null;
	if (typeof latitude !== 'number' || typeof longitude !== 'number')
		return null;
	if (!isValidCoordinates(latitude, longitude)) return null;

	return { source, latitude, longitude };
}

// Anything unreadable in storage (an older format, a hand edit) falls back to
// the defaults instead of breaking the clock.
function loadSettings(): Settings {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return defaultSettings;

		const parsed = JSON.parse(raw) as Record<string, unknown>;
		return {
			location: readStoredLocation(parsed.location),
			language: isLocale(parsed.language) ? parsed.language : null,
			dayBoundary: isDayBoundary(parsed.dayBoundary)
				? parsed.dayBoundary
				: DEFAULT_DAY_BOUNDARY,
			design: isDesign(parsed.design) ? parsed.design : DEFAULT_DESIGN,
			theme: isTheme(parsed.theme) ? parsed.theme : null,
		};
	} catch {
		return defaultSettings;
	}
}

function saveSettings(settings: Settings): void {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
	} catch {
		// Storage can be full or blocked (private mode); the clock keeps working for this visit.
	}
}

function createSettingsStore(): Writable<Settings> {
	const store = writable<Settings>(loadSettings());
	store.subscribe(saveSettings);
	return store;
}

export const settings = createSettingsStore();
