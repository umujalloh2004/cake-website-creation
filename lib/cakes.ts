export type CakeCategory = 'Classic' | 'Modern' | 'Artistic'

export type CakeDesign = {
  id: string
  name: string
  category: CakeCategory
  image: string
  description: string
  difficulty: 'Easy' | 'Medium' | 'Advanced'
  bestFor: string
  price: number
  serves: string
}

export const cakeCategories: Array<'All' | CakeCategory> = [
  'All',
  'Classic',
  'Modern',
  'Artistic',
]

export const cakeDesigns: CakeDesign[] = [
  {
    id: 'drip',
    name: 'Drip Cake',
    category: 'Modern',
    image: '/images/drip-cake.png',
    description:
      'Glossy ganache cascades over the edges, crowned with macarons, berries and treats piled high.',
    difficulty: 'Medium',
    bestFor: 'Birthdays',
    price: 65,
    serves: '12–16',
  },
  {
    id: 'naked',
    name: 'Semi-Naked Cake',
    category: 'Classic',
    image: '/images/naked-cake.png',
    description:
      'A thin scrape of frosting reveals the sponge layers beneath — rustic, relaxed and finished with fresh fruit.',
    difficulty: 'Easy',
    bestFor: 'Garden parties',
    price: 45,
    serves: '10–14',
  },
  {
    id: 'floral',
    name: 'Buttercream Florals',
    category: 'Artistic',
    image: '/images/floral-cake.png',
    description:
      'Hand-piped roses, peonies and blossoms in soft pastels turn the whole cake into a bouquet.',
    difficulty: 'Advanced',
    bestFor: 'Anniversaries',
    price: 95,
    serves: '14–18',
  },
  {
    id: 'geode',
    name: 'Geode Cake',
    category: 'Artistic',
    image: '/images/geode-cake.png',
    description:
      'Sparkling rock-candy crystals appear to burst from inside the cake, edged with shimmering gold leaf.',
    difficulty: 'Advanced',
    bestFor: 'Statement events',
    price: 150,
    serves: '20–30',
  },
  {
    id: 'vintage',
    name: 'Vintage Lambeth',
    category: 'Classic',
    image: '/images/vintage-cake.png',
    description:
      'Ornate over-piped frills, swags and cherries inspired by retro British cake decorating.',
    difficulty: 'Medium',
    bestFor: 'Celebrations',
    price: 75,
    serves: '12–16',
  },
  {
    id: 'minimal',
    name: 'Minimalist Sculpture',
    category: 'Modern',
    image: '/images/minimal-cake.png',
    description:
      'Smooth matte frosting and a single sculptural accent — proof that less really can be more.',
    difficulty: 'Medium',
    bestFor: 'Modern weddings',
    price: 120,
    serves: '16–24',
  },
]
