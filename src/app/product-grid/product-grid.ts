import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product, priceLabel } from '../data/products';

/** Shared grid used by the JDM, Off-Road and Wheel collection pages. */
@Component({
  selector: 'app-product-grid',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-grid.html',
  styleUrl: './product-grid.css',
})
export class ProductGrid {
  @Input({ required: true }) title = '';
  @Input() lede = '';
  @Input({ required: true }) products: Product[] = [];

  price = priceLabel;
}
