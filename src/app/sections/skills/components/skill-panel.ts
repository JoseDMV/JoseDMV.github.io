import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { SkillGroup } from '../../../core/data/portfolio';
import { Icon } from '../../../shared/icon/icon';

@Component({
  selector: 'div[appSkillPanel]',
  imports: [Icon],
  templateUrl: './skill-panel.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'skill-panel', id: 'skill-panel', 'aria-live': 'polite' },
})
export class SkillPanelComponent {
  readonly group = input.required<SkillGroup>();
  readonly index = input.required<number>();
  protected readonly t = inject(LanguageService).translate;
}
