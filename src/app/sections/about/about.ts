import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { Icon } from '../../shared/icon/icon';
import { expertise } from '../../core/data/portfolio';
import { ExpertiseCardComponent } from './components/expertise-card';

@Component({
  selector: 'section[appAbout]',
  imports: [Icon, ExpertiseCardComponent],
  templateUrl: './about.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { id: 'about', class: 'section container' },
})
export class AboutComponent {
  private readonly i18n = inject(LanguageService);
  protected readonly t = this.i18n.translate;
  protected readonly expertise = computed(() => this.i18n.localize(expertise));
}
