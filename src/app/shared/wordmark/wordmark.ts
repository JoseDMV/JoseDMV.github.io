import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'a[appWordmark]',
  template: 'DM<span>.</span>',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'wordmark', href: '#home', '[attr.aria-label]': 't(label())' },
})
export class WordmarkComponent {
  readonly label = input('David Maza home');
  protected readonly t = inject(LanguageService).translate;
}
