import { DOCUMENT } from '@angular/common';
import { afterNextRender, inject, Injectable, signal } from '@angular/core';
import { Language, localize, translate } from '../i18n/translations';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly currentLanguage = signal<Language>('en');
  readonly language = this.currentLanguage.asReadonly();
  readonly translate = (text: string): string => translate(text, this.language());

  constructor() {
    afterNextRender(() => {
      let language: Language = 'en';
      try {
        language =
          this.document.defaultView?.localStorage.getItem('dm-language') === 'es' ? 'es' : 'en';
      } catch {
        /* Browser storage is optional. */
      }
      this.setLanguage(language);
    });
  }

  localize<T>(value: T): T {
    return localize(value, this.language());
  }

  setLanguage(language: Language): void {
    this.currentLanguage.set(language);
    this.document.documentElement.lang = language;
    this.document.title =
      language === 'en'
        ? 'David Maza | Senior Software Engineer'
        : 'David Maza | Ingeniero de Software Senior';
    const description =
      language === 'en'
        ? 'Senior Software Engineer based in El Salvador. 10+ years building Angular applications, frontend architecture, full-stack solutions, and digital banking platforms.'
        : 'Ingeniero de Software Senior en El Salvador. Más de 10 años creando aplicaciones Angular, arquitectura frontend, soluciones full-stack y plataformas de banca digital.';
    this.document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    this.document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', this.document.title);
    this.document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', description);
    try {
      this.document.defaultView?.localStorage.setItem('dm-language', language);
    } catch {
      /* Keep the page usable when storage is unavailable. */
    }
  }
}
