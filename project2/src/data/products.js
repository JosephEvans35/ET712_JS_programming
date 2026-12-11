const products = [
  {
    id: 'comic-1',
    type: 'comic',
    title: 'The Clockwork Comet',
    creator: 'Mira Vale',
    category: 'Adventure Comic',
    priceCents: 1800,
    imageName: 'The Clockwork Comet cover',
    description: 'A young astronomer follows a strange comet to a city hidden among the stars.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'manga-1',
    type: 'manga',
    title: 'Moonlit Bento Club',
    creator: 'Ren Aoki',
    category: 'Slice-of-Life Manga',
    priceCents: 1250,
    imageName: 'Moonlit Bento Club cover',
    description: 'Three classmates discover that sharing lunch can turn an ordinary week into an adventure.',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'comic-2',
    type: 'comic',
    title: 'Harbor of Heroes',
    creator: 'Dax Rowan',
    category: 'Superhero Comic',
    priceCents: 1600,
    imageName: 'Harbor of Heroes cover',
    description: 'A small-town rescue crew becomes the unlikely guardian of a storm-battered harbor.',
    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'manga-2',
    type: 'manga',
    title: 'The Foxfire Archives',
    creator: 'Hana Mori',
    category: 'Fantasy Manga',
    priceCents: 1300,
    imageName: 'The Foxfire Archives cover',
    description: 'An apprentice archivist protects a library where every book contains a living spirit.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'comic-3',
    type: 'comic',
    title: 'Rooftop Radio',
    creator: 'Jules North',
    category: 'Mystery Comic',
    priceCents: 1750,
    imageName: 'Rooftop Radio cover',
    description: 'A late-night radio host pieces together clues hidden in messages from across the city.',
    image: 'https://images.unsplash.com/photo-1629992101753-56d196c8aaf4?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'manga-3',
    type: 'manga',
    title: 'Starship Tea House',
    creator: 'Kei Tanaka',
    category: 'Science-Fiction Manga',
    priceCents: 1400,
    imageName: 'Starship Tea House cover',
    description: 'A family-run tea shop welcomes travelers from every corner of the galaxy.',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'comic-4',
    type: 'comic',
    title: 'Lantern City Legends',
    creator: 'Omar Solis',
    category: 'Urban Fantasy Comic',
    priceCents: 2100,
    imageName: 'Lantern City Legends cover',
    description: 'A courier discovers that the city’s streetlamps keep an ancient magic in balance.',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=700&q=80'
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
    image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=700&q=80'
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
    image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=700&q=80'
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
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=700&q=80'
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
    image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=700&q=80'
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
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'comic-7',
    type: 'comic',
    title: 'Wildwood Detectives',
    creator: 'Rowan Pike',
    category: 'Mystery Comic',
    priceCents: 1875,
    imageName: 'Wildwood Detectives cover',
    description: 'Two young investigators follow a trail of clues through a forest that keeps changing.',
    image: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'manga-7',
    type: 'manga',
    title: 'Midnight Ramen Patrol',
    creator: 'Riku Watanabe',
    category: 'Comedy Manga',
    priceCents: 1250,
    imageName: 'Midnight Ramen Patrol cover',
    description: 'A cheerful food cart crew solves small neighborhood mysteries after closing time.',
    image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'comic-8',
    type: 'comic',
    title: 'Orbit Breakers',
    creator: 'Kai Mercer',
    category: 'Space Adventure Comic',
    priceCents: 2200,
    imageName: 'Orbit Breakers cover',
    description: 'A salvage crew races across the outer rings to recover a missing research station.',
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'manga-8',
    type: 'manga',
    title: 'Paper Crane Academy',
    creator: 'Aiko Hoshino',
    category: 'School Life Manga',
    priceCents: 1425,
    imageName: 'Paper Crane Academy cover',
    description: 'A group of art students turns a quiet club into a place for unlikely friendships.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'comic-9',
    type: 'comic',
    title: 'The Last Lighthouse',
    creator: 'Mara Finch',
    category: 'Adventure Comic',
    priceCents: 1450,
    imageName: 'The Last Lighthouse cover',
    description: 'A lighthouse keeper follows a mysterious signal to help ships through a strange fog.',
    image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'manga-9',
    type: 'manga',
    title: 'The Last Train to Hikari',
    creator: 'Nao Ishida',
    category: 'Drama Manga',
    priceCents: 1550,
    imageName: 'The Last Train to Hikari cover',
    description: 'A final train ride brings a student together with people who change her plans.',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=80'
  }
];

export default products;
