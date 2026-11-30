import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { Icon } from '../../shared/icon/icon';
import { ResumeService } from '../../core/services/resume.service';
import { Architecture } from './components/architecture';

@Component({
  selector: 'section[appHero]',
  imports: [Icon, Architecture],
  templateUrl: './hero.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { id: 'home', class: 'hero container' },
})
export class HeroComponent {
  private readonly i18n = inject(LanguageService);
  protected readonly t = this.i18n.translate;
  protected readonly language = this.i18n.language;
  protected readonly resume = inject(ResumeService);
}
