import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'div[appCareerHighlights]',
  templateUrl: './career-highlights.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'stats-strip' },
})
export class CareerHighlightsComponent {
  protected readonly t = inject(LanguageService).translate;
  protected readonly highlights = [
    { value: '10+', label: 'Years of experience' },
    { value: '5+', label: 'Years in digital banking' },
    { value: '6', label: 'Companies & organizations' },
    { value: '2', label: 'Languages · EN / ES' },
  ] as const;
}
