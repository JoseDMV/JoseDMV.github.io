import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'a[appSkipLink]',
  template: '{{t("Skip to content")}}',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'skip-link', href: '#main' },
})
export class SkipLinkComponent {
  protected readonly t = inject(LanguageService).translate;
}
