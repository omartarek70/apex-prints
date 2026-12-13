import { Component, OnInit, inject } from '@angular/core';
import { ProductGrid } from '../product-grid/product-grid';
import { ThemeService } from '../theme.service';
import { byCategory } from '../data/products';

@Component({
  selector: 'app-jdm',
  standalone: true,
  imports: [ProductGrid],
  template: `
    <app-product-grid
      title="JDM Prints"
      lede="Japanese performance icons, from a sunset GT-R to mosaic Subarus. Every print is a single clear subject with room to breathe."
      [products]="products"
    />
  `,
})
export class Jdm implements OnInit {
  private theme = inject(ThemeService);
  products = byCategory('JDM');

  ngOnInit() {
    this.theme.useSolidNav();
  }
}
