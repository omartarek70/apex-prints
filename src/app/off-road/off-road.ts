import { Component, OnInit, inject } from '@angular/core';
import { ProductGrid } from '../product-grid/product-grid';
import { ThemeService } from '../theme.service';
import { byCategory } from '../data/products';

@Component({
  selector: 'app-off-road',
  standalone: true,
  imports: [ProductGrid],
  template: `
    <app-product-grid
      title="Off-Road Prints"
      lede="Land Cruisers in dunes, flowers and open desert. Wide horizons, warm palettes, and a silhouette that still reads from across the room."
      [products]="products"
    />
  `,
})
export class OffRoad implements OnInit {
  private theme = inject(ThemeService);
  products = byCategory('Off-Road');

  ngOnInit() {
    this.theme.useSolidNav();
  }
}
