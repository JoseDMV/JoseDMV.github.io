import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { profile } from '../../core/data/profile';
import { LanguageService } from '../../core/services/language.service';
import { ResumeService } from '../../core/services/resume.service';
import { DialogComponent } from '../dialog/dialog';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-resume-dialog',
  imports: [DialogComponent, Icon],
  templateUrl: './resume-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
})
export class ResumeDialogComponent {
  protected readonly resume = inject(ResumeService);
  protected readonly t = inject(LanguageService).translate;
  protected readonly resumes = profile.resumes;
}
