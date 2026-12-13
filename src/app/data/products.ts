export type Category = 'JDM' | 'Off-Road' | 'Wheel';
export type Shape = 'Portrait' | 'Landscape';
export type Style = 'Photo' | 'Abstract' | 'Mosaic';

export interface Product {
  id: number;
  slug: string;
  title: string;
  priceMin: number;
  priceMax: number;
  image: string;
  category: Category;
  colours: string[];
  shape: Shape;
  style: Style;
  featured: boolean;
}

export interface Filters {
  category: Category | 'All';
  colour: string;
  shape: Shape | 'All';
}

export const EMPTY_FILTERS: Filters = { category: 'All', colour: 'All', shape: 'All' };

/**
 * Sample catalogue for the demo. Images are original SVG artwork generated for
 * this project (src/assets/art), not photography.
 */
export const PRODUCTS: Product[] = [
  {
    id: 1,
    slug: 'gtr-race-day',
    title: 'GT-R at Sunset',
    priceMin: 24,
    priceMax: 96,
    image: 'assets/art/gtr-race-day.svg',
    category: 'JDM',
    colours: ['Red'],
    shape: 'Portrait',
    style: 'Photo',
    featured: true,
  },
  {
    id: 2,
    slug: 'te37-colour-blocks',
    title: 'TE37 Colour Blocks',
    priceMin: 24,
    priceMax: 92,
    image: 'assets/art/te37-colour-blocks.svg',
    category: 'Wheel',
    colours: ['Yellow'],
    shape: 'Portrait',
    style: 'Abstract',
    featured: true,
  },
  {
    id: 3,
    slug: 'land-cruiser-lift',
    title: 'Land Cruiser, Dune Run',
    priceMin: 26,
    priceMax: 98,
    image: 'assets/art/land-cruiser-lift.svg',
    category: 'Off-Road',
    colours: ['Orange'],
    shape: 'Portrait',
    style: 'Photo',
    featured: true,
  },
  {
    id: 4,
    slug: 'land-cruiser-pink',
    title: 'Land Cruiser in Pink Field',
    priceMin: 26,
    priceMax: 98,
    image: 'assets/art/land-cruiser-pink.svg',
    category: 'Off-Road',
    colours: ['Pink'],
    shape: 'Portrait',
    style: 'Photo',
    featured: true,
  },
  {
    id: 13,
    slug: 'wheel-tokyo-pano',
    title: 'Tokyo Wheel Panorama',
    priceMin: 38,
    priceMax: 120,
    image: 'assets/art/wheel-tokyo-pano.svg',
    category: 'Wheel',
    colours: ['Blue'],
    shape: 'Landscape',
    style: 'Photo',
    featured: false,
  },
  {
    id: 14,
    slug: 'cruiser-desert-pano',
    title: 'Desert Run Panorama',
    priceMin: 38,
    priceMax: 120,
    image: 'assets/art/cruiser-desert-pano.svg',
    category: 'Off-Road',
    colours: ['Orange'],
    shape: 'Landscape',
    style: 'Photo',
    featured: false,
  },
  {
    id: 5,
    slug: 'gc8-poppy-field',
    title: 'Impreza GC8 in Poppies',
    priceMin: 24,
    priceMax: 96,
    image: 'assets/art/gc8-poppy-field.svg',
    category: 'JDM',
    colours: ['Red'],
    shape: 'Portrait',
    style: 'Photo',
    featured: false,
  },
  {
    id: 6,
    slug: 'land-cruiser-sunflower',
    title: 'Land Cruiser in Sunflowers',
    priceMin: 26,
    priceMax: 98,
    image: 'assets/art/land-cruiser-sunflower.svg',
    category: 'Off-Road',
    colours: ['Yellow'],
    shape: 'Portrait',
    style: 'Photo',
    featured: false,
  },
  {
    id: 7,
    slug: 'bbs-rs-tokyo',
    title: 'BBS RS, Tokyo Skyline',
    priceMin: 28,
    priceMax: 110,
    image: 'assets/art/bbs-rs-tokyo.svg',
    category: 'Wheel',
    colours: ['Purple'],
    shape: 'Portrait',
    style: 'Photo',
    featured: false,
  },
  {
    id: 8,
    slug: 'r34-crane-lift',
    title: 'R34 Mosaic',
    priceMin: 28,
    priceMax: 110,
    image: 'assets/art/r34-crane-lift.svg',
    category: 'JDM',
    colours: ['Blue'],
    shape: 'Portrait',
    style: 'Mosaic',
    featured: false,
  },
  {
    id: 9,
    slug: 'te37-new-york',
    title: 'TE37, New York',
    priceMin: 28,
    priceMax: 110,
    image: 'assets/art/te37-new-york.svg',
    category: 'Wheel',
    colours: ['Teal'],
    shape: 'Portrait',
    style: 'Photo',
    featured: false,
  },
  {
    id: 10,
    slug: '22b-mosaic-pool',
    title: '22B Poolside Mosaic',
    priceMin: 28,
    priceMax: 110,
    image: 'assets/art/22b-mosaic-pool.svg',
    category: 'JDM',
    colours: ['Teal'],
    shape: 'Portrait',
    style: 'Mosaic',
    featured: false,
  },
  {
    id: 11,
    slug: 'evo-abstract',
    title: 'Evolution, Abstract',
    priceMin: 24,
    priceMax: 92,
    image: 'assets/art/evo-abstract.svg',
    category: 'JDM',
    colours: ['Purple'],
    shape: 'Portrait',
    style: 'Abstract',
    featured: false,
  },
  {
    id: 12,
    slug: 'r34-abstract-lines',
    title: 'R34 Abstract',
    priceMin: 24,
    priceMax: 92,
    image: 'assets/art/r34-abstract-lines.svg',
    category: 'JDM',
    colours: ['Grey'],
    shape: 'Portrait',
    style: 'Abstract',
    featured: false,
  },
];

export const CATEGORIES: Category[] = ['JDM', 'Off-Road', 'Wheel'];

export const CATEGORY_PATHS: Record<Category, string> = {
  JDM: '/jdm',
  'Off-Road': '/off-road',
  Wheel: '/wheels',
};

export function byCategory(category: Category, products: Product[] = PRODUCTS): Product[] {
  return products.filter((p) => p.category === category);
}

export function featured(products: Product[] = PRODUCTS, limit = 4): Product[] {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function newest(products: Product[] = PRODUCTS, limit = 4): Product[] {
  return products.slice(-limit).reverse();
}

const norm = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const compact = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '');

function matchesQuery(product: Product, query: string): boolean {
  const spaced = norm(query);
  const joined = compact(query);
  if (!spaced) {
    return true;
  }
  const fields = [product.title, product.category, product.style, ...product.colours];
  return fields.some((field) => norm(field).includes(spaced) || compact(field).includes(joined));
}

/** Pure filter used by the shop page: search text plus category, colour and shape. */
export function filterProducts(products: Product[], query: string, filters: Filters): Product[] {
  return products.filter((product) => {
    const matchesSearch = matchesQuery(product, query);

    const matchesCategory = filters.category === 'All' || product.category === filters.category;
    const matchesColour = filters.colour === 'All' || product.colours.includes(filters.colour);
    const matchesShape = filters.shape === 'All' || product.shape === filters.shape;

    return matchesSearch && matchesCategory && matchesColour && matchesShape;
  });
}

export function priceLabel(product: Product): string {
  return `$${product.priceMin} – $${product.priceMax}`;
}
