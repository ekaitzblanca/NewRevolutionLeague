import { TestBed } from '@angular/core/testing';
import { DOCUMENT } from '@angular/common';
import { Router, provideRouter } from '@angular/router';
import { SiteHeaderComponent } from './site-header.component';
import { routes } from '../../app.routes';

describe('SiteHeaderComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteHeaderComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('shows the competition logo and marks Home active on the root route', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');

    const fixture = TestBed.createComponent(SiteHeaderComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const logo = element.querySelector<HTMLImageElement>('.brand-link img');
    const homeLink = element.querySelector<HTMLAnchorElement>('.navigation-link');
    const contactLink = element.querySelector<HTMLAnchorElement>('.utility-contact');
    const socialLinks = element.querySelectorAll<HTMLAnchorElement>('.social-link');
    const socialIcons = element.querySelectorAll('.social-link img');

    expect(logo?.getAttribute('src')).toBe('images/branding/logo_sin_fondo.webp');
    expect(logo?.alt).toBe('New Revolution League');
    expect(homeLink?.getAttribute('aria-current')).toBe('page');
    expect(contactLink?.getAttribute('href')).toBe('mailto:newrevolutionleaguerl@gmail.com');
    expect(contactLink?.textContent).toContain('newrevolutionleaguerl@gmail.com');
    expect(element.querySelector('.utility-socials__label')?.textContent).toBe('Síguenos en');
    expect(socialLinks).toHaveLength(4);
    expect(socialIcons).toHaveLength(4);
    expect(Array.from(socialLinks).every((link) => !link.hasAttribute('href'))).toBe(true);

    await router.navigateByUrl('/inscripciones');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const navigationLinks = element.querySelectorAll<HTMLAnchorElement>('.navigation-link');
    expect(navigationLinks[0].hasAttribute('aria-current')).toBe(false);
    expect(navigationLinks[2].getAttribute('aria-current')).toBe('page');
  });

  it('switches header labels when English is selected', () => {
    const fixture = TestBed.createComponent(SiteHeaderComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLButtonElement>('.language-picker__trigger')?.click();
    fixture.detectChanges();
    const englishOption = Array.from(
      element.querySelectorAll<HTMLButtonElement>('.language-option'),
    ).find((option) => option.textContent?.includes('EN'));

    englishOption?.click();
    fixture.detectChanges();

    expect(element.querySelector('.primary-navigation')?.textContent).toContain('About us');
    expect(element.querySelector('.language-picker__trigger')?.textContent).toContain('EN');
    expect(TestBed.inject(DOCUMENT).documentElement.lang).toBe('en');
  });

  it('opens the mobile navigation and the divisions empty state', () => {
    const fixture = TestBed.createComponent(SiteHeaderComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLButtonElement>('.mobile-menu-toggle')?.click();
    fixture.detectChanges();
    expect(element.querySelector('.mobile-menu-toggle')?.getAttribute('aria-expanded')).toBe(
      'true',
    );

    element.querySelector<HTMLButtonElement>('.division-navigation__toggle')?.click();
    fixture.detectChanges();
    const divisionOptions = element.querySelector<HTMLElement>('.division-options');

    expect(divisionOptions?.hidden).toBe(false);
    expect(divisionOptions?.textContent).toContain('Próximamente');
  });

  it('renders every configured division without a fixed menu limit', () => {
    const fixture = TestBed.createComponent(SiteHeaderComponent);
    fixture.componentRef.setInput('divisions', [
      { name: 'Premier', slug: 'premier' },
      { name: 'Academy', slug: 'academy' },
      { name: 'Open', slug: 'open' },
    ]);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLButtonElement>('.division-navigation__toggle')?.click();
    fixture.detectChanges();

    expect(element.querySelectorAll('.division-options a')).toHaveLength(3);
  });
});
