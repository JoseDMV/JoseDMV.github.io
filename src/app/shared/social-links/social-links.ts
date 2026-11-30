import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { profile } from '../../core/data/profile';
import { LanguageService } from '../../core/services/language.service';
import { Icon } from '../icon/icon';

@Component({
  selector: 'div[appSocialLinks]',
  imports: [Icon],
  templateUrl: './social-links.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'social-links', role: 'group', '[attr.aria-label]': 't("Social profiles")' },
})
export class SocialLinksComponent {
  protected readonly links = profile.socialLinks;
  protected readonly t = inject(LanguageService).translate;
}
