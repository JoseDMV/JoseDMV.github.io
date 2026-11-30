import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { profile } from '../../core/data/profile';
import { WordmarkComponent } from '../../shared/wordmark/wordmark';

@Component({
  selector: 'footer[appFooter]',
  imports: [WordmarkComponent],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'container site-footer' },
})
export class FooterComponent {
  protected readonly t = inject(LanguageService).translate;
  protected readonly year = profile.copyrightYear;
}
