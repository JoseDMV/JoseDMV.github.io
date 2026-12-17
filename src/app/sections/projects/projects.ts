import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { Icon } from '../../shared/icon/icon';
import { SectionHeadingComponent } from '../../shared/section-heading/section-heading';
import { projects, Project } from '../../core/data/portfolio';
import { ProjectCardComponent } from './components/project-card';
import { ProjectDetailsComponent } from './components/project-details';

@Component({
  selector: 'section[appProjects]',
  imports: [Icon, SectionHeadingComponent, ProjectCardComponent, ProjectDetailsComponent],
  templateUrl: './projects.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { id: 'projects', class: 'section container' },
})
export class ProjectsComponent {
  private readonly i18n = inject(LanguageService);
  protected readonly t = this.i18n.translate;
  protected readonly filters = [
    'All work',
    'Applied AI',
    'FinTech',
    'Design systems',
    'Enterprise',
    'Public sector',
  ];
  protected readonly filter = signal('All work');
  protected readonly filteredProjects = computed(() =>
    this.i18n.localize(
      projects.filter(
        (project) => this.filter() === 'All work' || project.category === this.filter(),
      ),
    ),
  );
  protected readonly selectedProjectId = signal<string | null>(null);
  protected readonly selectedProject = computed(() => {
    const project = projects.find((project) => project.visual === this.selectedProjectId());
    return project ? this.i18n.localize(project) : null;
  });

  protected openProject(project: Project): void {
    this.selectedProjectId.set(project.visual);
  }
}
