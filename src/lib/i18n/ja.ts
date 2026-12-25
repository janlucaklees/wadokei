import type { Messages } from './messages';

const ja: Messages = {
	locale: 'ja',
	clockLabel: '時計',
	aboutLink: 'この時計について ↓',
	settings: '設定',
	close: '閉じる',
	language: '言語',
	location: '場所',
	timeZoneApproximate: {
		before: '現在、時計はお使いのタイムゾーン（',
		after:
			'）から推定したおおよその場所を使っています。日の出・日の入り、ひいては一刻の長さが数分ずれることがあります。',
	},
	timeZoneEquator: {
		before: 'お使いのタイムゾーン（',
		after:
			'）からは場所がわからないため、赤道上の地点を仮定しています。時刻が大きくずれることがあります。',
	},
	forExactClock:
		'正確な時計にするには、現在地を共有するか、座標を入力してください。',
	browserLocation: {
		before: 'ブラウザが共有した現在地を使っています：',
		after: '',
	},
	manualLocation: {
		before: '入力された座標を使っています：',
		after: '',
	},
	locating: '現在地を取得中…',
	useMyLocation: '現在地を使う',
	updateMyLocation: '現在地を更新する',
	enterCoordinates: 'または座標を入力（十進法の度）',
	latitude: '緯度',
	longitude: '経度',
	latitudeExample: '例：35.6895',
	longitudeExample: '例：139.6917',
	saveCoordinates: '座標を保存',
	bothCoordinatesNeeded: '緯度と経度の両方を入力してください。',
	coordinatesOutOfRange:
		'緯度は-90から90、経度は-180から180の範囲で入力してください（十進法の度）。',
	forgetLocation: '現在地を削除して、タイムゾーンに戻す',
	whatDoTheseMean: 'これはどういう意味？',
	privacy:
		'設定と現在地はこのブラウザ内にのみ保存され、どこにも送信されません。',
	geolocation: {
		unsupported: 'このブラウザは現在地を共有できません。',
		denied:
			'現在地へのアクセスが拒否されました。ブラウザの設定で許可するか、下に座標を入力してください。',
		timeout: '現在地の取得に時間がかかりすぎました。もう一度お試しください。',
		unavailable: 'ブラウザが現在地を特定できませんでした。',
	},
	clockFace: '文字盤',
	designs: {
		makie: {
			title: '蒔絵',
			detail: '漆に金。固定された針の下で文字盤が回ります。',
		},
		sumi: {
			title: '墨',
			detail: '紙に墨。夜は暗さとともに濃くなるぼかしで表します。',
		},
		sora: {
			title: '空',
			detail: 'あなたの場所の今日の空の色。',
		},
		classic: {
			title: 'クラシック',
			detail: '最初のデザイン。色分けされた区画。',
		},
	},
	theme: 'ライトまたはダーク',
	themes: {
		light: 'ライト',
		dark: 'ダーク',
	},
	dayBoundaryLegend: '昼と夜の境目',
	dayBoundaries: {
		'sun-depression': {
			title: '夜明けと日暮れ（太陽が地平線下7.36°）',
			detail: '1798年から1872年までの公式の定め。おすすめ。',
		},
		'fixed-offset': {
			title: '夜明けと日暮れ（日の出の36分前、日の入りの36分後）',
			detail: '1798年までの暦の古い定め。',
		},
		'sunrise-sunset': {
			title: '日の出と日の入り',
			detail:
				'江戸時代初期のやり方だった可能性はありますが、18〜19世紀の定めではありません。',
		},
	},
	solarTimes: {
		sunrise: '日の出',
		morning: '朝',
		noon: '正午',
		afternoon: '昼過ぎ',
		sunset: '日の入り',
		evening: '宵',
		midnight: '真夜中',
		'before dawn': '夜明け前',
	},
	zodiacSigns: {
		Rat: 'ね',
		Ox: 'うし',
		Tiger: 'とら',
		Rabbit: 'う',
		Dragon: 'たつ',
		Snake: 'み',
		Horse: 'うま',
		Goat: 'ひつじ',
		Monkey: 'さる',
		Rooster: 'とり',
		Dog: 'いぬ',
		Pig: 'い',
	},
};

export default ja;
