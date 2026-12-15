export type Service = {
	title: string;
	id: string;
	description: string;
	items: readonly string[];
	image: string;
	alt: string;
	imageSide: 'left' | 'right';
};

export const services = [
	{
		title: 'Rakentaminen',
		id: 'rakentaminen',
		description: 'Uudisrakennukset, lisärakennukset ja muut rakennustyöt.',
		items: [
			'Uudisrakennukset',
			'Lisärakennukset esim. varastot, autotallit',
			'Laajennukset ja muut rakennustyöt'
		],
		image: '/images/palvelut/rakentaminen',
		alt: 'Vaalea puuverhoiltu talo metsäisessä pihassa, kukkaistutuksia etualalla.',
		imageSide: 'right'
	},
	{
		title: 'Remontit',
		id: 'remontit',
		description:
			'Kodin sisätilojen remontit, kuten keittiöt, saunat, kylpyhuoneet ja muut huoneistoremontit.',
		items: [
			'Sisäremontit ja pintatyöt',
			'Keittiö-, kylpyhuone- ja saunaremontit',
			'Tilamuutokset ja kunnostukset'
		],
		image: '/images/palvelut/lattian-korjaus',
		alt: 'Keskeneräisessä sisätilassa puulankkuja, katkaisusaha ja työvälineitä.',
		imageSide: 'left'
	},
	{
		title: 'Korjaukset',
		id: 'korjaukset',
		description: 'Pienet ja suuremmat korjaustyöt sekä rakennusten kunnostukset tarpeen mukaan.',
		items: [
			'Vahinkokorjaukset',
			'Rakenteiden korjaukset ja kunnostukset',
			'Korjaus- ja huoltotyöt'
		],
		image: '/images/palvelut/korjaukset',
		alt: 'Sisätilan lattialle pinottuja punaruskeita kattotiiliä.',
		imageSide: 'right'
	},
	{
		title: 'Terassit ja ulkorakennukset',
		id: 'terassit-ja-ulkorakennukset',
		description: 'Terassit, aidat, piharakenteet ja ulkorakennukset.',
		items: ['Terassit ja patiot', 'Aidat ja rakenteet', 'Ulkorakennukset'],
		image: '/images/palvelut/terassit-ja-ulkorakennukset',
		alt: 'Talon vierustan puuterassi, puukaide ja rimoitettu näkösuoja.',
		imageSide: 'left'
	}
] as const satisfies readonly Service[];
