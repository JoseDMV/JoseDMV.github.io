import { DOCUMENT } from '@angular/common';
import { afterNextRender, DestroyRef, inject, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly currentSection = signal('home');
  readonly activeSection = this.currentSection.asReadonly();

  constructor() {
    afterNextRender(() => {
      const window = this.document.defaultView;
      if (!window) return;
      const sections = Array.from(
        this.document.querySelectorAll<HTMLElement>('main > section[id]'),
      );
      const updateActiveSection = () => {
        let active = 'home';
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= 160) active = section.id;
        }
        if (
          window.scrollY + window.innerHeight >=
          this.document.documentElement.scrollHeight - 50
        ) {
          active = 'contact';
        }
        this.currentSection.set(active);
      };
      window.addEventListener('scroll', updateActiveSection, { passive: true });
      updateActiveSection();
      this.destroyRef.onDestroy(() => window.removeEventListener('scroll', updateActiveSection));
    });
  }
}
