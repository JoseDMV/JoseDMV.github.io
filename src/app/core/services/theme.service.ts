import { DOCUMENT } from '@angular/common';
import { afterNextRender, inject, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly isLight = signal(false);
  readonly light = this.isLight.asReadonly();

  constructor() {
    afterNextRender(() => {
      try {
        this.isLight.set(this.document.defaultView?.localStorage.getItem('dm-theme') === 'light');
      } catch {
        /* Default to dark when storage is unavailable. */
      }
      this.applyTheme();
    });
  }

  toggle(): void {
    this.isLight.update((value) => !value);
    this.applyTheme();
    try {
      this.document.defaultView?.localStorage.setItem('dm-theme', this.light() ? 'light' : 'dark');
    } catch {
      /* Theme switching works without storage. */
    }
  }

  private applyTheme(): void {
    this.document.documentElement.dataset['theme'] = this.light() ? 'light' : 'dark';
  }
}
