import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'div[appLanguageSwitch]',
  templateUrl: './language-switch.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'language-switch', role: 'group', 'aria-label': 'Language / Idioma' },
})
export class LanguageSwitchComponent {
  protected readonly i18n = inject(LanguageService);
  protected readonly language = this.i18n.language;
}
