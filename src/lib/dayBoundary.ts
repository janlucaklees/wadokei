import SunCalc from 'suncalc';

// Where the clock puts the border between day and night (ake-mutsu at dawn,
// kure-mutsu at dusk). The article under the clock explains the three rules.
export type DayBoundary = 'sun-depression' | 'fixed-offset' | 'sunrise-sunset';

export const DAY_BOUNDARIES: ReadonlyArray<DayBoundary> = [
	'sun-depression',
	'fixed-offset',
	'sunrise-sunset',
];

export const DEFAULT_DAY_BOUNDARY: DayBoundary = 'sun-depression';

// Kansei calendar (1798): the sun's centre 7°21′40″ below the horizon.
export const SUN_DEPRESSION_DEGREES = 7 + 21 / 60 + 40 / 3600;

// Almanacs before 1798: 2.5 koku of 100 per day, i.e. 36 minutes.
export const FIXED_OFFSET_MINUTES = 36;

SunCalc.addTime(-SUN_DEPRESSION_DEGREES, 'akeMutsu', 'kureMutsu');
// The almanacs counted the 36 minutes from the sun's centre on the horizon,
// not from the modern apparent sunrise (upper edge, with refraction), which
// comes about 4 minutes earlier.
SunCalc.addTime(0, 'centreRise', 'centreSet');

export type DayBorders = {
	dawn: Date;
	dusk: Date;
	sunrise: Date;
	sunset: Date;
	// True when the sun-depression rule was asked for but the sun never gets
	// that far below the horizon on this day (summer nights north of ~59°);
	// the fixed 36 minutes are used instead.
	usedFallback: boolean;
};

function isValidDate(date: Date | undefined): date is Date {
	return date instanceof Date && !Number.isNaN(date.getTime());
}

function shiftMinutes(date: Date, minutes: number): Date {
	return new Date(date.getTime() + minutes * 60_000);
}

export function isDayBoundary(value: unknown): value is DayBoundary {
	return DAY_BOUNDARIES.includes(value as DayBoundary);
}

export function getDayBorders(
	date: Date,
	latitude: number,
	longitude: number,
	boundary: DayBoundary,
): DayBorders {
	const times = SunCalc.getTimes(date, latitude, longitude) as ReturnType<
		typeof SunCalc.getTimes
	> & {
		akeMutsu?: Date;
		kureMutsu?: Date;
		centreRise?: Date;
		centreSet?: Date;
	};
	const { sunrise, sunset } = times;

	const fixed = {
		dawn: shiftMinutes(
			isValidDate(times.centreRise) ? times.centreRise : sunrise,
			-FIXED_OFFSET_MINUTES,
		),
		dusk: shiftMinutes(
			isValidDate(times.centreSet) ? times.centreSet : sunset,
			FIXED_OFFSET_MINUTES,
		),
	};

	switch (boundary) {
		case 'sunrise-sunset':
			return {
				dawn: sunrise,
				dusk: sunset,
				sunrise,
				sunset,
				usedFallback: false,
			};
		case 'fixed-offset':
			return { ...fixed, sunrise, sunset, usedFallback: false };
		case 'sun-depression':
			if (isValidDate(times.akeMutsu) && isValidDate(times.kureMutsu)) {
				return {
					dawn: times.akeMutsu,
					dusk: times.kureMutsu,
					sunrise,
					sunset,
					usedFallback: false,
				};
			}
			return { ...fixed, sunrise, sunset, usedFallback: true };
	}
}
