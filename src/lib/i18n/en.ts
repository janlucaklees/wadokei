import type { Messages } from './messages';

const en: Messages = {
	locale: 'en',
	clockLabel: 'Clock',
	aboutLink: 'About this clock ↓',
	settings: 'Settings',
	close: 'Close',
	language: 'Language',
	location: 'Location',
	timeZoneApproximate: {
		before:
			'The clock currently uses an approximate location based on your time zone, ',
		after:
			'. Sunrise and sunset, and with them the length of each hour, may be off by several minutes.',
	},
	timeZoneEquator: {
		before: 'Your time zone, ',
		after:
			', does not tell where you are, so the clock assumes a place on the equator. The hours may be off considerably.',
	},
	forExactClock:
		'For an exact clock, share your location or enter your coordinates.',
	browserLocation: {
		before: 'The clock uses the location your browser shared: ',
		after: '.',
	},
	manualLocation: {
		before: 'The clock uses the coordinates you entered: ',
		after: '.',
	},
	locating: 'Locating…',
	useMyLocation: 'Use my location',
	updateMyLocation: 'Update my location',
	enterCoordinates: 'Or enter coordinates (decimal degrees)',
	latitude: 'Latitude',
	longitude: 'Longitude',
	latitudeExample: 'e.g. 35.6895',
	longitudeExample: 'e.g. 139.6917',
	saveCoordinates: 'Save coordinates',
	bothCoordinatesNeeded: 'Please enter both latitude and longitude.',
	coordinatesOutOfRange:
		'Latitude must be between -90 and 90, longitude between -180 and 180 (decimal degrees).',
	forgetLocation: 'Forget my location and use the time zone again',
	whatDoTheseMean: 'What do these mean?',
	privacy:
		'Your settings and location are stored only in this browser and are never sent anywhere.',
	geolocation: {
		unsupported: 'Your browser cannot share its location.',
		denied:
			'Access to your location was denied. You can allow it in your browser settings or enter your coordinates below.',
		timeout:
			'Your browser took too long to find your location. Please try again.',
		unavailable: 'Your browser could not determine your location.',
	},
	clockFace: 'Clock face',
	designs: {
		makie: {
			title: 'Lacquer',
			detail: 'Gold on lacquer. The dial turns under a fixed pointer.',
		},
		sumi: {
			title: 'Ink',
			detail: 'Ink on paper. The night is a wash that deepens with the dark.',
		},
		sora: {
			title: 'Sky',
			detail: 'The colours of today’s sky at your location.',
		},
		classic: {
			title: 'Classic',
			detail: 'The first design, with coloured segments.',
		},
	},
	theme: 'Light or dark',
	themes: {
		light: 'Light',
		dark: 'Dark',
	},
	dayBoundaryLegend: 'Day and night begin at',
	dayBoundaries: {
		'sun-depression': {
			title: 'Dawn and dusk, sun 7.36° below the horizon',
			detail: 'The official rule from 1798 until 1872. Recommended.',
		},
		'fixed-offset': {
			title: 'Dawn and dusk, 36 minutes before sunrise and after sunset',
			detail: 'The older rule of the almanacs, until 1798.',
		},
		'sunrise-sunset': {
			title: 'Sunrise and sunset',
			detail:
				'Possibly the practice of the early Edo period, but not the rule of the 18th and 19th centuries.',
		},
	},
	solarTimes: {
		sunrise: 'sunrise',
		morning: 'morning',
		noon: 'noon',
		afternoon: 'afternoon',
		sunset: 'sunset',
		evening: 'evening',
		midnight: 'midnight',
		'before dawn': 'before dawn',
	},
	zodiacSigns: {
		Rat: 'Rat',
		Ox: 'Ox',
		Tiger: 'Tiger',
		Rabbit: 'Rabbit',
		Dragon: 'Dragon',
		Snake: 'Snake',
		Horse: 'Horse',
		Goat: 'Goat',
		Monkey: 'Monkey',
		Rooster: 'Rooster',
		Dog: 'Dog',
		Pig: 'Pig',
	},
};

export default en;
