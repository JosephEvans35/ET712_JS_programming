import clockworkComet from '../images/clockwork-comet .jpeg';
import moonlitBentoClub from '../images/moonlit-bento-club.jpeg';
import harborOfHeroes from '../images/harbor-of-heroes.jpeg';
import foxfireArchives from '../images/Foxfire-Archives.jpeg';
import rooftopRadio from '../images/Rooftop-Radio.jpeg';
import starshipTeaHouse from '../images/Starship-Tea-House.jpeg';
import lanternCityLegends from '../images/Lantern-City-Legends.jpeg';
import cherryBlossomCircuit from '../images/Cherry-Blossom-Circuit.jpeg';
import paperPhoenix from '../images/The-Paper-Phoenix.jpeg';
import spiritOfTheNorthWind from '../images/Spirit-of-the-North-Wind.jpeg';
import neonKnights from '../images/Neon-Knights.jpeg';
import littlePlanetRepairShop from '../images/Little-Planet-Repair-Shop.jpeg';







const products = [
  {
    id: 'comic-1',
    type: 'comic',
    title: 'The Clockwork Comet',
    creator: 'Mira Vale',
    category: 'Adventure Comic',
    priceCents: 1800,
    description: 'A young astronomer follows a strange comet to a city hidden among the stars.',
    image: clockworkComet
  },
  {
    id: 'manga-1',
    type: 'manga',
    title: 'Moonlit Bento Club',
    creator: 'Ren Aoki',
    category: 'Slice-of-Life Manga',
    priceCents: 1250,
    description: 'Three classmates discover that sharing lunch can turn an ordinary week into an adventure.',
    image: moonlitBentoClub
  },
  {
    id: 'comic-2',
    type: 'comic',
    title: 'Harbor of Heroes',
    creator: 'Dax Rowan',
    category: 'Superhero Comic',
    priceCents: 1600,
    description: 'A small-town rescue crew becomes the unlikely guardian of a storm-battered harbor.',
    image: harborOfHeroes
  },
  {
    id: 'manga-2',
    type: 'manga',
    title: 'The Foxfire Archives',
    creator: 'Hana Mori',
    category: 'Fantasy Manga',
    priceCents: 1300,
    description: 'An apprentice archivist protects a library where every book contains a living spirit.',
    image: foxfireArchives
  },
  {
    id: 'comic-3',
    type: 'comic',
    title: 'Rooftop Radio',
    creator: 'Jules North',
    category: 'Mystery Comic',
    priceCents: 1750,
    description: 'A late-night radio host pieces together clues hidden in messages from across the city.',
    image: rooftopRadio
  },
  {
    id: 'manga-3',
    type: 'manga',
    title: 'Starship Tea House',
    creator: 'Kei Tanaka',
    category: 'Science-Fiction Manga',
    priceCents: 1400,
    description: 'A family-run tea shop welcomes travelers from every corner of the galaxy.',
    image: starshipTeaHouse
  },
  {
    id: 'comic-4',
    type: 'comic',
    title: 'Lantern City Legends',
    creator: 'Omar Solis',
    category: 'Urban Fantasy Comic',
    priceCents: 2100,
    description: 'A courier discovers that the city’s streetlamps keep an ancient magic in balance.',
    image: lanternCityLegends
  },
  {
    id: 'manga-4',
    type: 'manga',
    title: 'Cherry Blossom Circuit',
    creator: 'Emi Kato',
    category: 'Sports Manga',
    priceCents: 1150,
    imageName: 'Cherry Blossom Circuit cover',
    description: 'A rookie cyclist and her teammates race to save their neighborhood club.',
    image: cherryBlossomCircuit
  },
  {
    id: 'comic-5',
    type: 'comic',
    title: 'The Paper Phoenix',
    creator: 'Tessa Lane',
    category: 'Fantasy Comic',
    priceCents: 1925,
    imageName: 'The Paper Phoenix cover',
    description: 'A young artist’s origami creatures take flight to defend a traveling book fair.',
    image: paperPhoenix
  },
  {
    id: 'manga-5',
    type: 'manga',
    title: 'Spirit of the North Wind',
    creator: 'Sora Nami',
    category: 'Adventure Manga',
    priceCents: 1375,
    imageName: 'Spirit of the North Wind cover',
    description: 'A mountain guide teams up with a playful wind spirit to find a lost village.',
    image: spiritOfTheNorthWind
  },
  {
    id: 'comic-6',
    type: 'comic',
    title: 'Neon Knights',
    creator: 'A. J. Cross',
    category: 'Science-Fiction Comic',
    priceCents: 1500,
    imageName: 'Neon Knights cover',
    description: 'A team of night-shift mechanics builds a robot to protect their neighborhood.',
    image: neonKnights
  },
  {
    id: 'manga-6',
    type: 'manga',
    title: 'Little Planet Repair Shop',
    creator: 'Yui Sato',
    category: 'Science-Fiction Manga',
    priceCents: 1200,
    imageName: 'Little Planet Repair Shop cover',
    description: 'Two siblings travel between tiny worlds fixing the gadgets that keep them spinning.',
    image: littlePlanetRepairShop
  }
];

export default products;
