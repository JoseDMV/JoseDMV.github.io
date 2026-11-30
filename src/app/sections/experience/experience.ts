import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { SectionHeadingComponent } from '../../shared/section-heading/section-heading';
import { experience } from '../../core/data/portfolio';
import { ExperienceItemComponent } from './components/experience-item';

@Component({
  selector: 'section[appExperience]',
  imports: [SectionHeadingComponent, ExperienceItemComponent],
  templateUrl: './experience.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { id: 'experience', class: 'section experience-section' },
})
export class ExperienceComponent {
  private readonly i18n = inject(LanguageService);
  protected readonly experience = computed(() => this.i18n.localize(experience));
  protected readonly expandedExperience = signal<number | null>(0);

  protected toggleExperience(index: number): void {
    this.expandedExperience.update((value) => (value === index ? null : index));
  }
}
