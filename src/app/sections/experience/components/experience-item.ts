import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { Experience } from '../../../core/data/portfolio';
import { Icon } from '../../../shared/icon/icon';
import { TagListComponent } from '../../../shared/tag-list/tag-list';

@Component({
  selector: 'article[appExperienceItem]',
  imports: [Icon, TagListComponent],
  templateUrl: './experience-item.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'experience-item', '[class.expanded]': 'expanded()' },
})
export class ExperienceItemComponent {
  readonly job = input.required<Experience>();
  readonly index = input.required<number>();
  readonly expanded = input(false);
  readonly toggled = output<void>();
  protected readonly t = inject(LanguageService).translate;
}
