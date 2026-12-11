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

const DEFAULT_SOCIAL_LINKS: readonly HeaderSocialLink[] = [
  { name: 'Discord', platform: 'discord', url: null },
  { name: 'Twitch', platform: 'twitch', url: null },
  { name: 'X', platform: 'x', url: null },
  { name: 'YouTube', platform: 'youtube', url: null },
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

  readonly copy = computed(() =>
    this.language() === 'es'
      ? {
          about: 'Conócenos',
          closeMenu: 'Cerrar menú',
          divisions: 'Divisiones',
          divisionsPending: 'Próximamente',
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
        }
      : {
          about: 'About us',
          closeMenu: 'Close menu',
          divisions: 'Divisions',
          divisionsPending: 'Coming soon',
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
        },
  );

  readonly contactEmail = input<string | null>('newrevolutionleaguerl@gmail.com');
  readonly socialLinks = input<readonly HeaderSocialLink[]>(DEFAULT_SOCIAL_LINKS);
  readonly divisions = input<readonly HeaderDivisionLink[]>([]);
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
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
    this.divisionMenuOpen.set(false);
  }

  toggleDivisionMenu(): void {
    this.divisionMenuOpen.update((open) => !open);
    this.languageMenuOpen.set(false);
  }

  closeMenus(): void {
    this.mobileMenuOpen.set(false);
    this.divisionMenuOpen.set(false);
    this.languageMenuOpen.set(false);
  }

  preventUnavailableSocialLink(event: MouseEvent, url: string | null): void {
    if (!url) {
      event.preventDefault();
    }
  }
}
