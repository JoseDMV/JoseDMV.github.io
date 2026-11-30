import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { SkillGroup } from '../../../core/data/portfolio';

@Component({
  selector: 'div[appSkillTabs]',
  templateUrl: './skill-tabs.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'skill-tabs', role: 'group', '[attr.aria-label]': 't("Skill categories")' },
})
export class SkillTabsComponent {
  readonly groups = input.required<readonly SkillGroup[]>();
  readonly selectedIndex = input.required<number>();
  readonly selectionChanged = output<number>();
  protected readonly t = inject(LanguageService).translate;
}
