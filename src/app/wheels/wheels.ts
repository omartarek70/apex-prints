import { Component, OnInit, inject } from '@angular/core';
import { ProductGrid } from '../product-grid/product-grid';
import { ThemeService } from '../theme.service';
import { byCategory } from '../data/products';

@Component({
  selector: 'app-wheels',
  standalone: true,
  imports: [ProductGrid],
  template: `
    <app-product-grid
      title="Wheel Prints"
      lede="Close-up wheel studies: spokes, lips and centre caps drawn large, plus city skylines built around them."
      [products]="products"
    />
  `,
})
export class Wheels implements OnInit {
  private theme = inject(ThemeService);
  products = byCategory('Wheel');

  ngOnInit() {
    this.theme.useSolidNav();
  }
}
