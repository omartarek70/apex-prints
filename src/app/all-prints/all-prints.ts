import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../theme.service';
import {
  CATEGORIES,
  EMPTY_FILTERS,
  Filters,
  PRODUCTS,
  Product,
  filterProducts,
  priceLabel,
} from '../data/products';

interface FaqItem {
  question: string;
  answer: string;
  open: boolean;
}

@Component({
  selector: 'app-all-prints',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './all-prints.html',
  styleUrl: './all-prints.css',
})
export class ALLPrints implements OnInit {
  private theme = inject(ThemeService);

  readonly categories: (string)[] = ['All', ...CATEGORIES];
  readonly shapes = ['All', 'Portrait', 'Landscape'];
  readonly colours = ['All', ...new Set(PRODUCTS.flatMap((p) => p.colours))];

  searchQuery = signal('');
  activeFilters = signal<Filters>({ ...EMPTY_FILTERS });

  shapeOpen = false;
  colourOpen = false;

  filteredProducts = computed(() =>
    filterProducts(PRODUCTS, this.searchQuery(), this.activeFilters()),
  );

  faqs: FaqItem[] = [
    {
      question: 'What is this catalogue, exactly?',
      answer:
        'Sample content for a demo storefront. The fourteen prints, their prices and the artwork are made for this project, so nothing here is for sale.',
      open: false,
    },
    {
      question: 'How does the filtering work?',
      answer:
        'Search and the three filters run over one typed catalogue in the browser, so the grid updates as you type without a round trip to a server.',
      open: false,
    },
    {
      question: 'Is there a cart or checkout?',
      answer:
        'No. This build covers the storefront: catalogue, collections, search and filters. A cart, accounts and payment are out of scope for the demo.',
      open: false,
    },
  ];

  relatedSearches = ['GT-R', 'Land Cruiser', 'TE37', 'Mosaic'];

  ngOnInit() {
    this.theme.useSolidNav();
  }

  price(product: Product) {
    return priceLabel(product);
  }

  onSearchChange(query: string) {
    this.searchQuery.set(query);
  }

  search(tag: string) {
    this.searchQuery.set(tag);
  }

  setCategory(category: Filters['category']) {
    this.activeFilters.update((f) => ({ ...f, category }));
  }

  setShape(shape: Filters['shape']) {
    this.activeFilters.update((f) => ({ ...f, shape }));
    this.shapeOpen = false;
  }

  setColour(colour: string) {
    this.activeFilters.update((f) => ({ ...f, colour }));
    this.colourOpen = false;
  }

  reset() {
    this.activeFilters.set({ ...EMPTY_FILTERS });
    this.searchQuery.set('');
  }

  toggleShape() {
    this.shapeOpen = !this.shapeOpen;
    this.colourOpen = false;
  }

  toggleColour() {
    this.colourOpen = !this.colourOpen;
    this.shapeOpen = false;
  }

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
