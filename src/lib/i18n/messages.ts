import type { DayBoundary } from '../dayBoundary';
import type { Design, Theme } from '../appearance';

// A sentence with one highlighted value in the middle, e.g. a time zone.
export type Framed = { before: string; after: string };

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

export type Messages = {
	locale: string;
	clockLabel: string;
	aboutLink: string;
	settings: string;
	close: string;
	language: string;
	location: string;
	timeZoneApproximate: Framed;
	timeZoneEquator: Framed;
	forExactClock: string;
	browserLocation: Framed;
	manualLocation: Framed;
	locating: string;
	useMyLocation: string;
	updateMyLocation: string;
	enterCoordinates: string;
	latitude: string;
	longitude: string;
	latitudeExample: string;
	longitudeExample: string;
	saveCoordinates: string;
	bothCoordinatesNeeded: string;
	coordinatesOutOfRange: string;
	forgetLocation: string;
	whatDoTheseMean: string;
	privacy: string;
	geolocation: Record<GeolocationFailure, string>;
	clockFace: string;
	designs: Record<Design, { title: string; detail: string }>;
	theme: string;
	themes: Record<Theme, string>;
	dayBoundaryLegend: string;
	dayBoundaries: Record<DayBoundary, { title: string; detail: string }>;
	solarTimes: Record<SolarTimeKey, string>;
	zodiacSigns: Record<ZodiacSign, string>;
};
