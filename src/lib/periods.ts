import type Period from '../types/TypePeriod';

// The six night and six day periods, each starting at dusk and dawn.
export const nightPeriods: Array<Period> = [
	{
		zodiacSign: 'Rooster',
		zodiacSymbol: '酉',
		japaneseNumeral: '六',
		strikes: '6',
		solarTime: 'sunset',
	} as Period,
	{
		zodiacSign: 'Dog',
		zodiacSymbol: '戌',
		japaneseNumeral: '五',
		strikes: '5',
		solarTime: 'evening',
	} as Period,
	{
		zodiacSign: 'Pig',
		zodiacSymbol: '亥',
		japaneseNumeral: '四',
		strikes: '4',
		solarTime: 'evening',
	} as Period,
	{
		zodiacSign: 'Rat',
		zodiacSymbol: '子',
		japaneseNumeral: '九',
		strikes: '9',
		solarTime: 'midnight',
	} as Period,
	{
		zodiacSign: 'Ox',
		zodiacSymbol: '丑',
		japaneseNumeral: '八',
		strikes: '8',
		solarTime: 'before dawn',
	} as Period,
	{
		zodiacSign: 'Tiger',
		zodiacSymbol: '寅',
		japaneseNumeral: '七',
		strikes: '7',
		solarTime: 'before dawn',
	} as Period,
];
export const dayPeriods: Array<Period> = [
	{
		zodiacSign: 'Rabbit',
		zodiacSymbol: '卯',
		japaneseNumeral: '六',
		strikes: '6',
		solarTime: 'sunrise',
	} as Period,
	{
		zodiacSign: 'Dragon',
		zodiacSymbol: '辰',
		japaneseNumeral: '五',
		strikes: '5',
		solarTime: 'morning',
	} as Period,
	{
		zodiacSign: 'Snake',
		zodiacSymbol: '巳',
		japaneseNumeral: '四',
		strikes: '4',
		solarTime: 'morning',
	} as Period,
	{
		zodiacSign: 'Horse',
		zodiacSymbol: '午',
		japaneseNumeral: '九',
		strikes: '9',
		solarTime: 'noon',
	} as Period,
	{
		zodiacSign: 'Goat',
		zodiacSymbol: '未',
		japaneseNumeral: '八',
		strikes: '8',
		solarTime: 'afternoon',
	} as Period,
	{
		zodiacSign: 'Monkey',
		zodiacSymbol: '申',
		japaneseNumeral: '七',
		strikes: '7',
		solarTime: 'afternoon',
	} as Period,
];
