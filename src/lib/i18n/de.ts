import type { Messages } from './messages';

const de: Messages = {
	locale: 'de',
	clockLabel: 'Uhr',
	aboutLink: 'Über diese Uhr ↓',
	settings: 'Einstellungen',
	close: 'Schließen',
	language: 'Sprache',
	location: 'Standort',
	timeZoneApproximate: {
		before:
			'Die Uhr verwendet gerade einen ungefähren Standort, abgeleitet aus deiner Zeitzone ',
		after:
			'. Sonnenaufgang und -untergang, und damit die Länge jeder Stunde, können um mehrere Minuten abweichen.',
	},
	timeZoneEquator: {
		before: 'Deine Zeitzone, ',
		after:
			', verrät nicht, wo du bist. Die Uhr nimmt deshalb einen Ort am Äquator an. Die Stunden können deutlich abweichen.',
	},
	forExactClock:
		'Für eine genaue Uhr gib deinen Standort frei oder trag deine Koordinaten ein.',
	browserLocation: {
		before:
			'Die Uhr verwendet den Standort, den dein Browser freigegeben hat: ',
		after: '.',
	},
	manualLocation: {
		before: 'Die Uhr verwendet die Koordinaten, die du eingegeben hast: ',
		after: '.',
	},
	locating: 'Standort wird ermittelt…',
	useMyLocation: 'Meinen Standort verwenden',
	updateMyLocation: 'Meinen Standort aktualisieren',
	enterCoordinates: 'Oder Koordinaten eingeben (Dezimalgrad)',
	latitude: 'Breitengrad',
	longitude: 'Längengrad',
	latitudeExample: 'z. B. 35,6895',
	longitudeExample: 'z. B. 139,6917',
	saveCoordinates: 'Koordinaten speichern',
	bothCoordinatesNeeded: 'Bitte gib Breiten- und Längengrad ein.',
	coordinatesOutOfRange:
		'Der Breitengrad muss zwischen -90 und 90 liegen, der Längengrad zwischen -180 und 180 (Dezimalgrad).',
	forgetLocation: 'Meinen Standort vergessen und wieder die Zeitzone verwenden',
	whatDoTheseMean: 'Was bedeutet das?',
	privacy:
		'Deine Einstellungen und dein Standort werden nur in diesem Browser gespeichert und nirgendwohin gesendet.',
	geolocation: {
		unsupported: 'Dein Browser kann seinen Standort nicht freigeben.',
		denied:
			'Der Zugriff auf deinen Standort wurde verweigert. Du kannst ihn in den Browser-Einstellungen erlauben oder unten deine Koordinaten eingeben.',
		timeout:
			'Dein Browser hat zu lange gebraucht, um deinen Standort zu finden. Bitte versuch es noch einmal.',
		unavailable: 'Dein Browser konnte deinen Standort nicht bestimmen.',
	},
	clockFace: 'Zifferblatt',
	designs: {
		makie: {
			title: 'Lack',
			detail:
				'Gold auf Lack. Das Zifferblatt dreht sich unter einem festen Zeiger.',
		},
		sumi: {
			title: 'Tusche',
			detail:
				'Tusche auf Papier. Die Nacht ist eine Lavierung, die mit der Dunkelheit tiefer wird.',
		},
		sora: {
			title: 'Himmel',
			detail: 'Die Farben des heutigen Himmels an deinem Ort.',
		},
		classic: {
			title: 'Klassisch',
			detail: 'Der erste Entwurf, mit farbigen Feldern.',
		},
	},
	theme: 'Hell oder dunkel',
	themes: {
		light: 'Hell',
		dark: 'Dunkel',
	},
	dayBoundaryLegend: 'Tag und Nacht beginnen',
	dayBoundaries: {
		'sun-depression': {
			title:
				'in der Morgen- und Abenddämmerung, Sonne 7,36° unter dem Horizont',
			detail: 'Die amtliche Regel von 1798 bis 1872. Empfohlen.',
		},
		'fixed-offset': {
			title:
				'in der Morgen- und Abenddämmerung, 36 Minuten vor Sonnenaufgang und nach Sonnenuntergang',
			detail: 'Die ältere Regel der Kalender, bis 1798.',
		},
		'sunrise-sunset': {
			title: 'bei Sonnenaufgang und Sonnenuntergang',
			detail:
				'Vielleicht die Praxis der frühen Edo-Zeit, aber nicht die Regel des 18. und 19. Jahrhunderts.',
		},
	},
	solarTimes: {
		sunrise: 'Sonnenaufgang',
		morning: 'Morgen',
		noon: 'Mittag',
		afternoon: 'Nachmittag',
		sunset: 'Sonnenuntergang',
		evening: 'Abend',
		midnight: 'Mitternacht',
		'before dawn': 'vor dem Morgengrauen',
	},
	zodiacSigns: {
		Rat: 'Ratte',
		Ox: 'Ochse',
		Tiger: 'Tiger',
		Rabbit: 'Hase',
		Dragon: 'Drache',
		Snake: 'Schlange',
		Horse: 'Pferd',
		Goat: 'Ziege',
		Monkey: 'Affe',
		Rooster: 'Hahn',
		Dog: 'Hund',
		Pig: 'Schwein',
	},
};

export default de;
