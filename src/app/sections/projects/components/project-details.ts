import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { Project } from '../../../core/data/portfolio';
import { DialogComponent } from '../../../shared/dialog/dialog';
import { TagListComponent } from '../../../shared/tag-list/tag-list';

@Component({
  selector: 'app-project-details',
  imports: [DialogComponent, TagListComponent],
  templateUrl: './project-details.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
})
export class ProjectDetailsComponent {
  readonly project = input<Project | null>(null);
  readonly closed = output<void>();
  protected readonly t = inject(LanguageService).translate;
}
