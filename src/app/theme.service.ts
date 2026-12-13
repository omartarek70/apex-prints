import { Injectable, signal, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Keeps the fixed header readable: transparent with light text while a dark hero
 * is in view, solid cream with dark text once it scrolls away (and on every page
 * that has no hero).
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly isNavLight = signal(false);

  private observer?: IntersectionObserver;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  /** Watch a dark hero element. */
  initHero(hero: HTMLElement) {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.observer?.disconnect();
    this.isNavLight.set(false);
    this.observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.intersectionRatio ?? 0;
        this.isNavLight.set(visible < 0.25);
      },
      { threshold: [0, 0.25, 0.5, 1] },
    );
    this.observer.observe(hero);
  }

  /** Pages without a hero always use the solid header. */
  useSolidNav() {
    this.observer?.disconnect();
    this.observer = undefined;
    this.isNavLight.set(true);
  }
}
