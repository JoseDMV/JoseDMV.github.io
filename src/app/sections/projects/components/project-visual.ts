import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { Project } from '../../../core/data/portfolio';
import { Icon } from '../../../shared/icon/icon';

@Component({
  selector: 'div[appProjectVisual]',
  imports: [Icon],
  templateUrl: './project-visual.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': '"project-visual visual-" + project().visual', 'aria-hidden': 'true' },
})
export class ProjectVisualComponent {
  readonly project = input.required<Project>();
  protected readonly t = inject(LanguageService).translate;
}
