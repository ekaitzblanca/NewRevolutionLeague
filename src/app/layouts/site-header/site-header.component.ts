import { DOCUMENT, NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

type Language = 'es' | 'en';
export type HeaderSocialPlatform = 'discord' | 'twitch' | 'x' | 'youtube';

export interface HeaderSocialLink {
  name: string;
  platform: HeaderSocialPlatform;
  url: string | null;
}

export interface HeaderDivisionLink {
  name: string;
  slug: string;
}

interface HeaderDivisionSection {
  label: string;
  slug: string;
}

const DEFAULT_SOCIAL_LINKS: readonly HeaderSocialLink[] = [
  { name: 'Discord', platform: 'discord', url: null },
  { name: 'Twitch', platform: 'twitch', url: null },
  { name: 'X', platform: 'x', url: null },
  { name: 'YouTube', platform: 'youtube', url: null },
];

const DEFAULT_DIVISIONS: readonly HeaderDivisionLink[] = [
  { name: 'División 1', slug: 'division-1' },
  { name: 'División 2', slug: 'division-2' },
];

@Component({
  selector: 'app-site-header',
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.css',
})
export class SiteHeaderComponent {
  private readonly document = inject(DOCUMENT);

  readonly language = signal<Language>('es');
  readonly languageMenuOpen = signal(false);
  readonly mobileMenuOpen = signal(false);
  readonly divisionMenuOpen = signal(false);
  readonly expandedDivisionSlug = signal<string | null>(null);

  readonly copy = computed(() =>
    this.language() === 'es'
      ? {
          about: 'Conócenos',
          closeMenu: 'Cerrar menú',
          divisions: 'Divisiones',
          divisionsPending: 'Próximamente',
          divisionSections: 'Secciones de {division}',
          classification: 'Clasificación',
          statistics: 'Estadísticas',
          teams: 'Equipos',
          calendar: 'Calendario',
          followUs: 'Síguenos en',
          home: 'Inicio',
          language: 'Idioma',
          languageEnglish: 'Inglés',
          languageSpanish: 'Castellano',
          menu: 'Abrir menú',
          registrations: 'Inscripciones',
          socialNetworks: 'Redes sociales',
          socialPending: 'Enlace oficial pendiente:',
          toggleDivisions: 'Mostrar divisiones',
          toggleDivisionSections: 'Mostrar opciones de {division}',
        }
      : {
          about: 'About us',
          closeMenu: 'Close menu',
          divisions: 'Divisions',
          divisionsPending: 'Coming soon',
          divisionSections: '{division} sections',
          classification: 'Standings',
          statistics: 'Statistics',
          teams: 'Teams',
          calendar: 'Schedule',
          followUs: 'Follow us on',
          home: 'Home',
          language: 'Language',
          languageEnglish: 'English',
          languageSpanish: 'Spanish',
          menu: 'Open menu',
          registrations: 'Registration',
          socialNetworks: 'Social media',
          socialPending: 'Official link pending:',
          toggleDivisions: 'Show divisions',
          toggleDivisionSections: 'Show options for {division}',
        },
  );

  readonly divisionSections = computed<readonly HeaderDivisionSection[]>(() => [
    { label: this.copy().teams, slug: 'equipos' },
    { label: this.copy().classification, slug: 'clasificacion' },
    { label: this.copy().statistics, slug: 'estadisticas' },
    { label: this.copy().calendar, slug: 'calendario' },
  ]);

  readonly contactEmail = input<string | null>('newrevolutionleaguerl@gmail.com');
  readonly socialLinks = input<readonly HeaderSocialLink[]>(DEFAULT_SOCIAL_LINKS);
  readonly divisions = input<readonly HeaderDivisionLink[]>(DEFAULT_DIVISIONS);
  readonly socialIconPaths: Readonly<Record<HeaderSocialPlatform, string>> = {
    discord: 'images/social/discord.svg',
    twitch: 'images/social/twitch.svg',
    x: 'images/social/x.svg',
    youtube: 'images/social/youtube.svg',
  };

  setLanguage(language: Language): void {
    this.language.set(language);
    this.document.documentElement.lang = language;
    this.languageMenuOpen.set(false);
  }

  toggleLanguageMenu(): void {
    this.languageMenuOpen.update((open) => !open);
    this.divisionMenuOpen.set(false);
    this.expandedDivisionSlug.set(null);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
    this.divisionMenuOpen.set(false);
    this.expandedDivisionSlug.set(null);
  }

  openDivisionMenu(): void {
    if (!this.divisionMenuOpen()) {
      this.expandedDivisionSlug.set(null);
    }

    this.divisionMenuOpen.set(true);
    this.languageMenuOpen.set(false);
  }

  closeDivisionMenu(event?: FocusEvent): void {
    if (
      event?.currentTarget instanceof HTMLElement &&
      event.relatedTarget instanceof Node &&
      event.currentTarget.contains(event.relatedTarget)
    ) {
      return;
    }

    this.divisionMenuOpen.set(false);
    this.expandedDivisionSlug.set(null);
  }

  openDivisionSections(slug: string): void {
    this.expandedDivisionSlug.set(slug);
  }

  closeDivisionSections(slug: string, event?: FocusEvent): void {
    if (
      event?.currentTarget instanceof HTMLElement &&
      event.relatedTarget instanceof Node &&
      event.currentTarget.contains(event.relatedTarget)
    ) {
      return;
    }

    if (this.expandedDivisionSlug() === slug) {
      this.expandedDivisionSlug.set(null);
    }
  }

  closeMenus(): void {
    this.mobileMenuOpen.set(false);
    this.divisionMenuOpen.set(false);
    this.expandedDivisionSlug.set(null);
    this.languageMenuOpen.set(false);
  }

  divisionSectionLabel(template: string, divisionName: string): string {
    return template.replace('{division}', divisionName);
  }

  preventUnavailableSocialLink(event: MouseEvent, url: string | null): void {
    if (!url) {
      event.preventDefault();
    }
  }
}
