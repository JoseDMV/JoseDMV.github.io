import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { Icon } from '../../shared/icon/icon';
import { DOCUMENT } from '@angular/common';
import { profile } from '../../core/data/profile';
import { ResumeService } from '../../core/services/resume.service';
import { SocialLinksComponent } from '../../shared/social-links/social-links';

@Component({
  selector: 'section[appContact]',
  imports: [Icon, SocialLinksComponent],
  templateUrl: './contact.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { id: 'contact', class: 'contact-section' },
})
export class ContactComponent {
  protected readonly t = inject(LanguageService).translate;
  protected readonly resume = inject(ResumeService);
  protected readonly email = profile.email;
  protected readonly copyStatus = signal('Copy email');
  private readonly document = inject(DOCUMENT);
  private copyTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.copyTimer));
  }

  protected async copyEmail(): Promise<void> {
    try {
      const clipboard = this.document.defaultView?.navigator.clipboard;
      if (!clipboard) throw new Error('Clipboard unavailable');
      await clipboard.writeText(this.email);
      this.copyStatus.set('Email copied');
    } catch {
      this.copyStatus.set('Please select the email to copy');
    }
    clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => this.copyStatus.set('Copy email'), 3500);
  }
}
