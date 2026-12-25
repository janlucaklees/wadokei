// Shared by the design proposals in src/components/designs/: the twelve
// periods of the day as angles on the dial, and SVG path helpers in the
// dial's polar layout (centre at 0,0, angles in radians clockwise from the
// top, midnight at the bottom).
import { addDays } from 'date-fns';
import SunCalc from 'suncalc';

import getTimedPeriods from '../getTimedPeriods';
import getStartOfDay from '../getStartOfDay';
import { dayPeriods, nightPeriods } from '../periods';
import { getDayBorders, type DayBoundary } from '../dayBoundary';
import type Period from '../../types/TypePeriod';

const SECONDS_PER_DAY = 24 * 60 * 60;

export type FacePeriod = {
	period: Period;
	start: number;
	end: number;
	mid: number;
	width: number;
	isDay: boolean;
};

export function secondsToAngle(seconds: number): number {
	return (seconds / SECONDS_PER_DAY) * 2 * Math.PI + Math.PI;
}

export function timeToAngle(date: Date): number {
	return secondsToAngle(
		(date.getTime() - getStartOfDay(date).getTime()) / 1000,
	);
}

export function getFacePeriods(
	time: Date,
	latitude: number,
	longitude: number,
	boundary: DayBoundary,
): Array<FacePeriod> {
	const today = getDayBorders(time, latitude, longitude, boundary);
	const toFace =
		(isDay: boolean) =>
		({
			start,
			duration,
			period,
		}: ReturnType<typeof getTimedPeriods>[number]) => {
			const a0 = secondsToAngle(start);
			const width = (duration / SECONDS_PER_DAY) * 2 * Math.PI;
			return {
				period,
				start: a0,
				end: a0 + width,
				mid: a0 + width / 2,
				width,
				isDay,
			};
		};
	return [
		...getTimedPeriods(dayPeriods, today.dawn, today.dusk).map(toFace(true)),
		...getTimedPeriods(nightPeriods, today.dusk, addDays(today.dawn, 1)).map(
			toFace(false),
		),
	];
}

// The sun's altitude in degrees for `steps` evenly spaced moments of the day,
// starting at midnight.
export function getSunAltitudes(
	dayStart: number,
	latitude: number,
	longitude: number,
	steps: number,
): Array<number> {
	return Array.from({ length: steps }, (_, index) => {
		const date = new Date(dayStart + (index / steps) * SECONDS_PER_DAY * 1000);
		return (
			(SunCalc.getPosition(date, latitude, longitude).altitude * 180) / Math.PI
		);
	});
}

export function polar(angle: number, radius: number): [number, number] {
	return [Math.sin(angle) * radius, -Math.cos(angle) * radius];
}

function point(angle: number, radius: number): string {
	const [x, y] = polar(angle, radius);
	return `${x.toFixed(2)} ${y.toFixed(2)}`;
}

// A clockwise arc from a0 to a1.
export function arc(a0: number, a1: number, radius: number): string {
	const large = a1 - a0 > Math.PI ? 1 : 0;
	return `M ${point(a0, radius)} A ${radius} ${radius} 0 ${large} 1 ${point(a1, radius)}`;
}

// Whether a point at this angle lies in the lower half of the dial, where
// text along an arc would stand on its head.
export function isLowerHalf(angle: number): boolean {
	return Math.cos(angle) < 0;
}

// An arc for text: clockwise in the upper half, counter-clockwise in the
// lower half, so the text always reads upright. `offset` is a rotation the
// dial is drawn with (for a dial that turns).
export function textArc(
	a0: number,
	a1: number,
	radius: number,
	offset = 0,
): string {
	if (!isLowerHalf((a0 + a1) / 2 + offset)) return arc(a0, a1, radius);
	const large = a1 - a0 > Math.PI ? 1 : 0;
	return `M ${point(a1, radius)} A ${radius} ${radius} 0 ${large} 0 ${point(a0, radius)}`;
}

// A ring segment between two radii.
export function annulus(
	a0: number,
	a1: number,
	r0: number,
	r1: number,
): string {
	const large = a1 - a0 > Math.PI ? 1 : 0;
	return [
		`M ${point(a0, r1)}`,
		`A ${r1} ${r1} 0 ${large} 1 ${point(a1, r1)}`,
		`L ${point(a1, r0)}`,
		`A ${r0} ${r0} 0 ${large} 0 ${point(a0, r0)}`,
		'Z',
	].join(' ');
}

// A small deterministic random generator, so that drawn textures look the
// same on every render.
export function seededRandom(seed: number): () => number {
	let state = seed;
	return () => {
		state = (state * 1664525 + 1013904223) % 4294967296;
		return state / 4294967296;
	};
}

export function degrees(radians: number): number {
	return (radians * 180) / Math.PI;
}
