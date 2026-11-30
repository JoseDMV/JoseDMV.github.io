import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { SectionHeadingComponent } from '../../shared/section-heading/section-heading';
import { skillGroups } from '../../core/data/portfolio';
import { SkillTabsComponent } from './components/skill-tabs';
import { SkillPanelComponent } from './components/skill-panel';

@Component({
  selector: 'section[appSkills]',
  imports: [SectionHeadingComponent, SkillTabsComponent, SkillPanelComponent],
  templateUrl: './skills.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { id: 'skills', class: 'section skills-section' },
})
export class SkillsComponent {
  private readonly i18n = inject(LanguageService);
  protected readonly t = this.i18n.translate;
  protected readonly skillGroups = computed(() => this.i18n.localize(skillGroups));
  protected readonly activeSkill = signal(0);
}
