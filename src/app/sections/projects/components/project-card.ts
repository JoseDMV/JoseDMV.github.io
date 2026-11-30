import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Project } from '../../../core/data/portfolio';
import { Icon } from '../../../shared/icon/icon';
import { TagListComponent } from '../../../shared/tag-list/tag-list';
import { ProjectVisualComponent } from './project-visual';

@Component({
  selector: 'button[appProjectCard]',
  imports: [Icon, TagListComponent, ProjectVisualComponent],
  templateUrl: './project-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'project-card', 'aria-haspopup': 'dialog', '(click)': 'selected.emit(project())' },
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
  readonly selected = output<Project>();
}
