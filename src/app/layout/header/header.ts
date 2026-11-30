import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { Icon } from '../../shared/icon/icon';
import { NavigationService } from '../../core/services/navigation.service';
import { WordmarkComponent } from '../../shared/wordmark/wordmark';
import { LanguageSwitchComponent } from './components/language-switch';
import { ThemeToggleComponent } from './components/theme-toggle';

@Component({
  selector: 'header[appHeader]',
  imports: [Icon, WordmarkComponent, LanguageSwitchComponent, ThemeToggleComponent],
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'site-header' },
})
export class HeaderComponent {
  protected readonly t = inject(LanguageService).translate;
  protected readonly activeSection = inject(NavigationService).activeSection;
  protected readonly menuOpen = signal(false);

  protected navigate(): void {
    this.menuOpen.set(false);
  }
}
