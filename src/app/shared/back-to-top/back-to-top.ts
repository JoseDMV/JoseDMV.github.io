import { DOCUMENT } from '@angular/common';
import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-back-to-top',
  imports: [Icon],
  template: `@if (visible()) {
    <button type="button" class="back-to-top" [attr.aria-label]="t('Back to top')"
      [attr.title]="t('Back to top')" (click)="scrollToTop()"><app-icon name="arrow-up" /></button>
  }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BackToTopComponent {
  readonly visible = signal(false);
  protected readonly t = inject(LanguageService).translate;
  private readonly document = inject(DOCUMENT);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const view = this.document.defaultView;
      if (!view) return;
      const update = () => this.visible.set(view.scrollY > 0);
      update();
      view.addEventListener('scroll', update, { passive: true });
      destroyRef.onDestroy(() => view.removeEventListener('scroll', update));
    });
  }

  protected scrollToTop(): void {
    const view = this.document.defaultView;
    if (!view) return;
    const heading = this.document.querySelector<HTMLElement>('main h1');
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
    view.scrollTo({ top: 0, behavior: view.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
}
