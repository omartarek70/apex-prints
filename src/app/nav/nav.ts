import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../theme.service';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  readonly themeService = inject(ThemeService);
  readonly isOpen = signal(false);

  links = [
    { path: '/home', label: 'Home', text: 'Home' },
    { path: '/all-prints', label: 'All Prints', text: 'All Prints' },
    { path: '/jdm', label: 'JDM Prints', text: 'JDM Prints' },
    { path: '/off-road', label: 'Off-Road Prints', text: 'Off-Road Prints' },
    { path: '/wheels', label: 'Wheel Prints', text: 'Wheel Prints' },
  ];

  toggle() {
    this.isOpen.update((open) => !open);
  }

  close() {
    this.isOpen.set(false);
  }
}
