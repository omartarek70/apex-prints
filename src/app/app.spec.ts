import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App shell', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('creates the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the header brand and every primary route link', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.brand__store')?.textContent).toContain('Apex Prints');

    const hrefs = [...el.querySelectorAll('.nav-links a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(['/home', '/all-prints', '/jdm', '/off-road', '/wheels']);
  });

  it('renders the footer demo disclosure', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.footer-about')?.textContent).toContain('demo storefront');
  });
});
