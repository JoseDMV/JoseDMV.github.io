import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'section[appEducation]',
  imports: [Icon],
  templateUrl: './education.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { id: 'education', class: 'section container education-section' },
})
export class EducationComponent {
  protected readonly t = inject(LanguageService).translate;
}
