import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'div[appSectionHeading]',
  templateUrl: './section-heading.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'section-heading' },
})
export class SectionHeadingComponent {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly secondaryTitle = input('');
  readonly description = input.required<string>();
  readonly descriptionEnd = input.required<string>();
  protected readonly t = inject(LanguageService).translate;
}
