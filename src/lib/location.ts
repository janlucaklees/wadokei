import timezoneCoordinates from './timezoneCoordinates';

export type Coordinates = { latitude: number; longitude: number };

// Where the coordinates the clock uses came from. Only `browser` and `manual`
// are chosen by the user and stored; `timezone` is derived again on every visit.
export type ClockLocation =
	| ({ source: 'timezone'; timeZone: string } & Coordinates)
	| ({ source: 'browser' } & Coordinates)
	| ({ source: 'manual' } & Coordinates);

export type StoredLocation = Extract<
	ClockLocation,
	{ source: 'browser' | 'manual' }
>;

export function isValidCoordinates(
	latitude: number,
	longitude: number,
): boolean {
	return (
		Number.isFinite(latitude) &&
		Number.isFinite(longitude) &&
		latitude >= -90 &&
		latitude <= 90 &&
		longitude >= -180 &&
		longitude <= 180
	);
}

export function getBrowserTimeZone(): string {
	return Intl.DateTimeFormat().resolvedOptions().timeZone ?? 'UTC';
}

// Zones without a city (UTC, Etc/GMT+3, …) only tell us the offset. The
// longitude follows from it (15° per hour); the latitude is unknown, so the
// equator stands in for it.
export function deriveLocationFromTimeZone(
	timeZone: string,
	now: Date,
): ClockLocation {
	const city = timezoneCoordinates[timeZone];
	if (city) {
		return {
			source: 'timezone',
			timeZone,
			latitude: city[0],
			longitude: city[1],
		};
	}

	const longitude = Math.max(-180, Math.min(180, -now.getTimezoneOffset() / 4));
	return { source: 'timezone', timeZone, latitude: 0, longitude };
}

export function requestBrowserCoordinates(): Promise<Coordinates> {
	return new Promise((resolve, reject) => {
		if (!('geolocation' in navigator)) {
			reject(new Error('Your browser cannot share its location.'));
			return;
		}

		navigator.geolocation.getCurrentPosition(
			(position) =>
				resolve({
					latitude: position.coords.latitude,
					longitude: position.coords.longitude,
				}),
			(error) => reject(new Error(describeGeolocationError(error))),
			{ enableHighAccuracy: false, timeout: 20000, maximumAge: 600000 },
		);
	});
}

function describeGeolocationError(error: GeolocationPositionError): string {
	if (error.code === error.PERMISSION_DENIED) {
		return 'Access to your location was denied. You can allow it in your browser settings or enter your coordinates below.';
	}
	if (error.code === error.TIMEOUT) {
		return 'Your browser took too long to find your location. Please try again.';
	}
	return 'Your browser could not determine your location.';
}
