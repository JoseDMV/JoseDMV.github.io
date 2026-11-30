import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { ThemeService } from '../../../core/services/theme.service';
import { Icon } from '../../../shared/icon/icon';

@Component({
  selector: 'button[appThemeToggle]',
  imports: [Icon],
  templateUrl: './theme-toggle.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'icon-button theme-toggle',
    '(click)': 'theme.toggle()',
    '[attr.aria-label]': 't(light() ? "Switch to dark theme" : "Switch to light theme")',
    '[attr.title]': 't(light() ? "Dark theme" : "Light theme")',
  },
})
export class ThemeToggleComponent {
  protected readonly theme = inject(ThemeService);
  protected readonly light = this.theme.light;
  protected readonly t = inject(LanguageService).translate;
}
