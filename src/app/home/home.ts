import { Component, ElementRef, AfterViewInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ThemeService } from '../theme.service';
import { Product, featured, newest, priceLabel, CATEGORY_PATHS } from '../data/products';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements AfterViewInit {
  @ViewChild('hero', { static: true }) heroRef!: ElementRef<HTMLElement>;

  private themeService = inject(ThemeService);

  bestsellers: Product[] = featured();
  recent: Product[] = newest();
  price = priceLabel;
  paths = CATEGORY_PATHS;

  collections = [
    { label: 'Shop JDM prints', path: CATEGORY_PATHS.JDM },
    { label: 'Shop off-road prints', path: CATEGORY_PATHS['Off-Road'] },
    { label: 'Shop wheel prints', path: CATEGORY_PATHS.Wheel },
  ];

  ngAfterViewInit() {
    this.themeService.initHero(this.heroRef.nativeElement);
  }
}
