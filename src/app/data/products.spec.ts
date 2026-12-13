import {
  PRODUCTS,
  CATEGORIES,
  byCategory,
  featured,
  newest,
  filterProducts,
  EMPTY_FILTERS,
  priceLabel,
} from './products';

describe('catalogue', () => {
  it('has unique ids and slugs', () => {
    expect(new Set(PRODUCTS.map((p) => p.id)).size).toBe(PRODUCTS.length);
    expect(new Set(PRODUCTS.map((p) => p.slug)).size).toBe(PRODUCTS.length);
  });

  it('points every product at its own artwork', () => {
    const images = PRODUCTS.map((p) => p.image);
    expect(new Set(images).size).toBe(PRODUCTS.length);
    for (const image of images) {
      expect(image.startsWith('assets/art/')).toBe(true);
      expect(image.endsWith('.svg')).toBe(true);
    }
  });

  it('prices every product as a range that ends above where it starts', () => {
    for (const product of PRODUCTS) {
      expect(product.priceMin).toBeGreaterThan(0);
      expect(product.priceMax).toBeGreaterThan(product.priceMin);
      expect(priceLabel(product)).toBe(`$${product.priceMin} – $${product.priceMax}`);
    }
  });

  it('gives every collection something to show', () => {
    for (const category of CATEGORIES) {
      expect(byCategory(category).length).toBeGreaterThanOrEqual(3);
    }
  });

  it('returns four bestsellers and four newest prints without overlapping ids', () => {
    const best = featured();
    const fresh = newest();
    expect(best.length).toBe(4);
    expect(fresh.length).toBe(4);
    expect(best.every((p) => p.featured)).toBe(true);
    expect(new Set([...best, ...fresh].map((p) => p.id)).size).toBe(8);
  });
});

describe('filterProducts', () => {
  it('returns the whole catalogue with no query and empty filters', () => {
    expect(filterProducts(PRODUCTS, '', EMPTY_FILTERS).length).toBe(PRODUCTS.length);
  });

  it('filters by category, colour and shape', () => {
    const jdm = filterProducts(PRODUCTS, '', { ...EMPTY_FILTERS, category: 'JDM' });
    expect(jdm.length).toBeGreaterThan(0);
    expect(jdm.every((p) => p.category === 'JDM')).toBe(true);

    const pink = filterProducts(PRODUCTS, '', { ...EMPTY_FILTERS, colour: 'Pink' });
    expect(pink.length).toBeGreaterThan(0);
    expect(pink.every((p) => p.colours.includes('Pink'))).toBe(true);

    const wide = filterProducts(PRODUCTS, '', { ...EMPTY_FILTERS, shape: 'Landscape' });
    expect(wide.length).toBeGreaterThan(0);
    expect(wide.every((p) => p.shape === 'Landscape')).toBe(true);
  });

  it('matches search text against title, category, style and colour', () => {
    expect(filterProducts(PRODUCTS, 'gtr', EMPTY_FILTERS).length).toBeGreaterThan(0);
    expect(filterProducts(PRODUCTS, 'wheel', EMPTY_FILTERS).length).toBeGreaterThan(0);
    expect(filterProducts(PRODUCTS, 'mosaic', EMPTY_FILTERS).length).toBeGreaterThan(0);
    expect(filterProducts(PRODUCTS, 'zzzz', EMPTY_FILTERS).length).toBe(0);
  });

  it('combines search and filters instead of ignoring one', () => {
    const result = filterProducts(PRODUCTS, 'land cruiser', { ...EMPTY_FILTERS, category: 'Off-Road' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.category === 'Off-Road')).toBe(true);
    expect(result.every((p) => p.title.toLowerCase().includes('land cruiser'))).toBe(true);
  });
});
