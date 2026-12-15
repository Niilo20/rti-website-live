export type ReferenceImage = {
	thumbnail: string;
	full: string;
	alt: string;
};

export type Reference = {
	id: string;
	title: string;
	description: string;
	location?: string;
	highlights?: readonly string[];
	images: readonly ReferenceImage[];
};

// Image descriptions describe visible details in the full-size photos; owner visual QA is still required.
export const references: readonly Reference[] = [
	{
		id: 'rakentaminen',
		title: 'Rakentaminen',
		description: 'Uudisrakennuksia ja muita rakennustöitä vuosien varrelta.',
		images: [
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/01.webp',
				full: '/images/references/gallery/rakentaminen/full-size/01.webp',
				alt: 'Tummansinisen talon sivu ja pihatie'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/02.webp',
				full: '/images/references/gallery/rakentaminen/full-size/02.webp',
				alt: 'Tummansininen talo ja pihan kulkuväylä'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/03.webp',
				full: '/images/references/gallery/rakentaminen/full-size/03.webp',
				alt: 'Tummansinisen talon julkisivu pihan puolelta'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/04.webp',
				full: '/images/references/gallery/rakentaminen/full-size/04.webp',
				alt: 'Sininen talo, kuisti ja aidattu piha'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/05.webp',
				full: '/images/references/gallery/rakentaminen/full-size/05.webp',
				alt: 'Puupaneelilla verhoiltu sisätila ja ovi'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/06.webp',
				full: '/images/references/gallery/rakentaminen/full-size/06.webp',
				alt: 'Puupaneelilla verhoiltu huone ja ikkuna'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/07.webp',
				full: '/images/references/gallery/rakentaminen/full-size/07.webp',
				alt: 'Puupaneloitu sisätila, jossa on lautoja ja työvalaisin'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/08.webp',
				full: '/images/references/gallery/rakentaminen/full-size/08.webp',
				alt: 'Puuterassi, sininen seinäke ja keskeneräinen katos talon edustalla'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/09.webp',
				full: '/images/references/gallery/rakentaminen/full-size/09.webp',
				alt: 'Sisätila, jossa näkyy tulisija ja rakennustarvikkeita'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/10.webp',
				full: '/images/references/gallery/rakentaminen/full-size/10.webp',
				alt: 'Vaalea yksikerroksinen talo puiden reunustamalla pihalla'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/11.webp',
				full: '/images/references/gallery/rakentaminen/full-size/11.webp',
				alt: 'Vaalea talo, harmaa harjakatto ja kalustettu terassi puiden keskellä'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/12.webp',
				full: '/images/references/gallery/rakentaminen/full-size/12.webp',
				alt: 'Vaalean rakennuksen pitkä sivu ja ikkunat'
			}
		]
	},
	{
		id: 'remontit-ja-korjaukset',
		title: 'Remontit ja korjaukset',
		description: 'Kuvia erilaisista remonteista ja korjaustöistä työn eri vaiheissa.',
		images: [
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/01.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/01.webp',
				alt: 'Puulattian rakenne ja avattu lattia-alue'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/02.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/02.webp',
				alt: 'Lattiarakenteita ja rakennustarvikkeita sisätilassa'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/03.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/03.webp',
				alt: 'Punainen lautaseinä, pystylaudat, metallitangot ja tikkaat'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/04.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/04.webp',
				alt: 'Hirsiseinä ja vaaleat pystylaudat, joissa on pultteja'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/05.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/05.webp',
				alt: 'Hirsiseinän ja pultattujen pystylautojen liitos lähikuvassa'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/06.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/06.webp',
				alt: 'Osittain laatoitettu lattia, jossa on punaruskeita kuviolaattoja'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/07.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/07.webp',
				alt: 'Punaruskeita kuviolaattoja ja laatoittamatonta lattiaa lähikuvassa'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/08.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/08.webp',
				alt: 'Laatoitettu lattia huoneen nurkassa'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/09.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/09.webp',
				alt: 'Punaruskeita kohokuvioituja laattoja lähikuvassa'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/10.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/10.webp',
				alt: 'Punaruskea lattialaatoitus saumaristeineen ja seinustalla olevat putket'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/11.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/11.webp',
				alt: 'Punaruskea lattialaatoitus, jonka saumoissa on valkoiset saumaristit'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/12.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/12.webp',
				alt: 'Punaruskeita kuviolaattoja riveihin aseteltuna sisätilan lattialla'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/13.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/13.webp',
				alt: 'Huone, jossa on punertava lattia ja ikkuna'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/14.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/14.webp',
				alt: 'Raudoitus kivijalan vieressä sorapohjalla'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/15.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/15.webp',
				alt: 'Raudoitus ja lautakehikko kivijalan vieressä'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/16.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/16.webp',
				alt: 'Soralla täytetty perustus ja siitä nousevat punatulpalliset putket'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/17.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/17.webp',
				alt: 'Harkkoperustus, soratäyttö ja punatulpalliset putket rakennuksen seinustalla'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/18.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/18.webp',
				alt: 'Rakenteilla oleva puurunko hirsirakennuksen seinustalla'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/19.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/19.webp',
				alt: 'Puurunko, ikkuna-aukot ja kattopalkit hirsirakennuksen vieressä'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/20.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/20.webp',
				alt: 'Puinen tasanne ja kaide, lattialla työkaluja ja lautoja'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/21.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/21.webp',
				alt: 'Puinen kaide valkoisine pylväineen alhaalta kuvattuna'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/22.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/22.webp',
				alt: 'Takkaa varten valettu perustus keskeneräisessä lattiassa.'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/23.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/23.webp',
				alt: 'Puinen lattiarakenne ja keskellä oleva lattiakaivo'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/24.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/24.webp',
				alt: 'Puinen lattiarakenne ja keskellä oleva lattiakaivo'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/25.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/25.webp',
				alt: 'Lattiarakenne, lattiakaivo ja putkia'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/26.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/26.webp',
				alt: 'Keskeneräinen sisätila, jossa on levytetyt seinät, kattorimoitus ja riippuvat valot'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/27.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/27.webp',
				alt: 'Levytetty väliseinä ja avoin kattorimoitus johtoineen ja valoineen'
			}
		]
	},
	{
		id: 'terassit-ja-ulkorakennukset',
		title: 'Terassit ja ulkorakennukset',
		description: 'Terasseja ja piharakennuksia erilaisiin tarpeisiin ja ympäristöihin.',
		images: [
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/01.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/01.webp',
				alt: 'Katettu puuterassi vaakarimakaiteineen talon seinustalla'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/02.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/02.webp',
				alt: 'Puinen terassi talon seinustalla'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/03.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/03.webp',
				alt: 'Laaja puuterassi rakennuksen vieressä'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/04.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/04.webp',
				alt: 'Puinen terassi ja kaiteet rakennuksen edustalla'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/05.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/05.webp',
				alt: 'Puuterassi ja talon sisäänkäynti'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/06.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/06.webp',
				alt: 'Puinen terassi läheltä ja sen kaiderakenne'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/07.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/07.webp',
				alt: 'Puupaneloitu sisätila, kaksi päällekkäistä puutasoa ja tikkaat'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/08.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/08.webp',
				alt: 'Punainen piharakennus ja keskeneräinen terassi'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/09.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/09.webp',
				alt: 'Punainen piharakennus ja puinen terassi'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/10.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/10.webp',
				alt: 'Punainen piharakennus pihalla ja terassi edustalla'
			}
		]
	},
	{
		id: 'saunat',
		title: 'Saunat',
		description: 'Saunarakentamista perustuksista lauteisiin ja viimeistelyyn.',
		images: [
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/01.webp',
				full: '/images/references/gallery/saunat/full-size/01.webp',
				alt: 'Puiset saunanlauteet ja porrasjakkara oviaukosta kuvattuna'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/02.webp',
				full: '/images/references/gallery/saunat/full-size/02.webp',
				alt: 'Saunan puiset lauteet ja nurkkaus'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/03.webp',
				full: '/images/references/gallery/saunat/full-size/03.webp',
				alt: 'Keskeneräiset saunanlauteet, joiden päällä on työkaluja'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/04.webp',
				full: '/images/references/gallery/saunat/full-size/04.webp',
				alt: 'Saunan lauteiden kulma ja seinäpaneeli'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/05.webp',
				full: '/images/references/gallery/saunat/full-size/05.webp',
				alt: 'Sorapohja ja perustuksen vaaleat seinämät'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/06.webp',
				full: '/images/references/gallery/saunat/full-size/06.webp',
				alt: 'Soralla täytetty perustus ja tärylevy'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/07.webp',
				full: '/images/references/gallery/saunat/full-size/07.webp',
				alt: 'Soralla täytetty perustus ja kaivinkone puiden reunustamalla työmaalla'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/08.webp',
				full: '/images/references/gallery/saunat/full-size/08.webp',
				alt: 'Rakenteilla olevat hirsiseinät, joissa on ovi- ja ikkuna-aukot'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/09.webp',
				full: '/images/references/gallery/saunat/full-size/09.webp',
				alt: 'Puiset saunanlauteet ja askelmat'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/10.webp',
				full: '/images/references/gallery/saunat/full-size/10.webp',
				alt: 'Puiset saunanlauteet useassa tasossa lähikuvassa'
			}
		]
	}
];
