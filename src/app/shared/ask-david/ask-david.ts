import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, computed, inject, isDevMode, signal, viewChild } from '@angular/core';
import { profile } from '../../core/data/profile';
import { LanguageService } from '../../core/services/language.service';
import { Icon } from '../icon/icon';
import { chatCopy } from './chat-copy';
import { linkifyApprovedText, parseReply, validConfig, type ApprovedChatLink, type AnswerPart, type ChatConfig, type ChatMessage, type ChatSource } from './chat-client';
import { loadTurnstile, type Turnstile } from './turnstile';

const publicLinks: readonly ApprovedChatLink[] = [
  { labels: [profile.email], href: `mailto:${profile.email}` },
  ...profile.socialLinks.map(link => ({ labels: [link.name], href: link.url, newTab: true })),
  { labels: ['English resume', 'English résumé', 'resume in English', 'CV en inglés', 'currículum en inglés', `/${profile.resumes[0].url}`], href: profile.resumes[0].url, newTab: true },
  { labels: ['Spanish resume', 'Spanish résumé', 'resume in Spanish', 'CV en español', 'currículum en español', `/${profile.resumes[1].url}`], href: profile.resumes[1].url, newTab: true },
  { labels: ['contact section', 'sección de contacto'], href: '#contact' },
];

@Component({
  selector: 'app-ask-david', imports: [Icon], templateUrl: './ask-david.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AskDavidComponent {
  readonly copy = computed(() => chatCopy[this.language.language()]);
  private readonly language = inject(LanguageService);
  readonly opened = signal(false);
  readonly messages = signal<ChatMessage[]>([]);
  readonly references = signal<ChatSource[]>([]);
  readonly renderedMessages = computed<(ChatMessage & { parts: AnswerPart[] })[]>(() => this.messages().map(message => ({
    ...message,
    parts: message.role === 'assistant' ? linkifyApprovedText(message.content, publicLinks) : [{ text: message.content }],
  })));
  readonly showLatest = signal(false);
  readonly pending = signal(false);
  readonly draft = signal('');
  readonly failed = signal(false);
  readonly error = signal('');
  readonly announcement = signal('');
  readonly token = signal('');
  readonly configured = signal(false);
  readonly cooldown = signal(0);
  readonly viewportHeight = signal('100dvh');
  readonly keyboardBottom = signal('0px');
  private previousOverflow: string | null = null;
  private pointerStartedOnBackdrop = false;
  private config: ChatConfig | null = null;
  private widget?: string;
  private turnstile?: Turnstile;
  private controller?: AbortController;
  private generation = 0;
  private followingLatest = true;
  private scrollingToLatest = false;
  private scrollEndTimer?: number;
  private scrollFrame?: number;
  private destroyed = false;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('panel');
  private readonly input = viewChild.required<ElementRef<HTMLTextAreaElement>>('composer');
  private readonly thread = viewChild.required<ElementRef<HTMLElement>>('thread');
  private readonly verification = viewChild.required<ElementRef<HTMLElement>>('verification');
  private readonly launcher = viewChild.required<ElementRef<HTMLButtonElement>>('launcher');

  constructor() {
    const interval = window.setInterval(() => this.cooldown.update(n => Math.max(0, n - 1)), 1000);
    const resize = () => {
      const viewport = window.visualViewport;
      this.viewportHeight.set(`${viewport?.height ?? window.innerHeight}px`);
      this.keyboardBottom.set(`${Math.max(0, window.innerHeight - (viewport?.height ?? window.innerHeight) - (viewport?.offsetTop ?? 0))}px`);
    };
    window.visualViewport?.addEventListener('resize', resize);
    window.visualViewport?.addEventListener('scroll', resize);
    resize();
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      clearInterval(interval);
      clearTimeout(this.scrollEndTimer);
      if (this.scrollFrame !== undefined) cancelAnimationFrame(this.scrollFrame);
      this.controller?.abort();
      window.visualViewport?.removeEventListener('resize', resize);
      window.visualViewport?.removeEventListener('scroll', resize);
      this.restoreScroll();
      if (this.widget) this.turnstile?.remove(this.widget);
    });
  }
  async open(): Promise<void> {
    this.opened.set(true);
    this.dialog().nativeElement.showModal();
    this.previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    this.input().nativeElement.focus();
    try {
      if (!this.config) {
        const files = isDevMode() && ['localhost', '127.0.0.1'].includes(location.hostname)
          ? ['ai-config.local.json', 'ai-config.json'] : ['ai-config.json'];
        for (const file of files) {
          const response = await fetch(new URL(file, document.baseURI), { signal: AbortSignal.timeout(5000), cache: 'no-store' });
          if (!response.ok) continue;
          this.config = validConfig(await response.json());
          break;
        }
      }
      this.configured.set(!!this.config);
      if (!this.config || this.destroyed) return;
      if (this.opened()) this.input().nativeElement.focus();
      if (this.widget) { if (!this.token()) this.resetChallenge(); return; }
      this.turnstile = await loadTurnstile();
      if (this.destroyed) return;
      this.widget = this.turnstile.render(this.verification().nativeElement, {
        sitekey: this.config.turnstileSiteKey, action: 'ask-david', theme: 'auto', size: 'flexible',
        appearance: 'interaction-only',
        callback: (token: string) => this.token.set(token),
        'expired-callback': () => this.resetChallenge(),
        'error-callback': () => { this.token.set(''); this.error.set(this.copy().challengeError); },
      });
    } catch { this.error.set(this.config ? this.copy().challengeError : this.copy().unavailable); }
  }
  onAnswerLink(href: string): void { if (href.startsWith('#')) this.close(); }
  close(): void { this.dialog().nativeElement.close(); }
  onPointerDown(event: PointerEvent): void {
    this.pointerStartedOnBackdrop = this.isBackdrop(event);
  }
  onBackdropClick(event: MouseEvent): void {
    if (this.pointerStartedOnBackdrop && this.isBackdrop(event)) this.close();
    this.pointerStartedOnBackdrop = false;
  }
  private isBackdrop(event: MouseEvent): boolean {
    const panel = this.dialog().nativeElement;
    if (event.target !== panel) return false;
    const rect = panel.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom;
  }
  onClose(): void { this.opened.set(false); this.restoreScroll(); this.launcher().nativeElement.focus(); }
  private restoreScroll(): void {
    if (this.previousOverflow !== null) document.body.style.overflow = this.previousOverflow;
    this.previousOverflow = null;
  }
  reset(): void {
    this.generation++;
    this.controller?.abort();
    this.pending.set(false);
    this.messages.set([]);
    this.followingLatest = true;
    this.scrollingToLatest = false;
    this.showLatest.set(false);
    clearTimeout(this.scrollEndTimer);
    this.references.set([]);
    this.draft.set('');
    this.failed.set(false);
    this.error.set('');
    this.announcement.set(this.copy().cleared);
    this.resetChallenge();
    this.input().nativeElement.focus();
  }
  onKey(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) { event.preventDefault(); void this.send(); }
  }
  onScroll(): void {
    if (this.scrollingToLatest) {
      clearTimeout(this.scrollEndTimer);
      this.scrollEndTimer = window.setTimeout(() => this.finishScroll(), 140);
      return;
    }
    this.updateScrollPosition();
  }
  private updateScrollPosition(): void {
    const element = this.thread().nativeElement;
    this.followingLatest = element.scrollHeight - element.scrollTop - element.clientHeight < 80;
    this.showLatest.set(!this.followingLatest && this.messages().length > 0);
  }
  private finishScroll(): void {
    this.scrollingToLatest = false;
    this.updateScrollPosition();
  }
  onReadingIntent(): void {
    if (this.scrollFrame !== undefined) {
      cancelAnimationFrame(this.scrollFrame);
      this.scrollFrame = undefined;
    }
    if (this.scrollingToLatest) {
      const element = this.thread().nativeElement;
      element.scrollTo({ top: element.scrollTop, behavior: 'instant' });
      clearTimeout(this.scrollEndTimer);
      this.scrollingToLatest = false;
    }
    this.updateScrollPosition();
  }
  onThreadKey(event: KeyboardEvent): void {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) this.onReadingIntent();
  }
  goToLatest(): void {
    this.thread().nativeElement.focus({ preventScroll: true });
    this.scroll(true);
  }
  private scroll(force = false): void {
    if (!force && !this.followingLatest) { this.showLatest.set(true); return; }
    if (force) this.followingLatest = true;
    if (this.scrollFrame !== undefined) cancelAnimationFrame(this.scrollFrame);
    this.scrollFrame = requestAnimationFrame(() => {
      this.scrollFrame = undefined;
      if (!force && !this.followingLatest) return;
      const element = this.thread().nativeElement;
      this.scrollingToLatest = true;
      this.showLatest.set(false);
      element.scrollTo({
        top: element.scrollHeight,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
      clearTimeout(this.scrollEndTimer);
      this.scrollEndTimer = window.setTimeout(() => this.finishScroll(), 140);
    });
  }
  private resetChallenge(): void { this.token.set(''); if (this.widget) this.turnstile?.reset(this.widget); }
  async suggest(text: string): Promise<void> { this.draft.set(text); this.input().nativeElement.focus(); await this.send(); }
  async send(retry = false): Promise<void> {
    const text = (retry ? this.messages().at(-1)?.content : this.draft())?.trim() ?? '';
    if (this.pending() || this.cooldown() || !text || text.length > 1000 || !this.config) return;
    if (!this.token()) { this.error.set(this.copy().challenge); return; }
    let history = [...this.messages()];
    if (this.failed()) history.pop();
    history = [...history.slice(-6), { role: 'user', content: text }];
    // Bound both the submitted context and in-memory transcript.
    while (history.reduce((n, m) => n + m.content.length, 0) > 14000 && history.length > 1) history.splice(0, 2);
    this.messages.set(history);
    this.draft.set('');
    this.failed.set(false);
    this.error.set('');
    this.pending.set(true);
    this.announcement.set(this.copy().thinking);
    this.scroll(true);
    const generation = ++this.generation;
    const controller = new AbortController();
    this.controller = controller;
    const timer = window.setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(this.config.apiUrl, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: controller.signal,
        body: JSON.stringify({ messages: history, challengeToken: this.token() }), credentials: 'omit',
      });
      if (generation !== this.generation) return;
      if (!response.ok) {
        if (response.status === 429) {
          const seconds = Number(response.headers.get('Retry-After') ?? 60);
          this.cooldown.set(Math.min(86400, Math.max(1, Number.isFinite(seconds) ? seconds : 60)));
          throw new Error('busy');
        }
        throw new Error('unavailable');
      }
      const reply = parseReply(await response.json());
      if (generation !== this.generation) return;
      this.messages.update(items => [...items, { role: 'assistant', content: reply.answer }]);
      this.references.set(reply.sources);
      this.announcement.set(reply.answer);
      this.scroll();
    } catch (error) {
      if (generation !== this.generation) return;
      this.failed.set(true);
      this.draft.set(text);
      this.error.set(error instanceof Error && error.message === 'busy' ? this.copy().busy : this.copy().error);
    } finally {
      clearTimeout(timer);
      if (generation === this.generation) { this.pending.set(false); this.resetChallenge(); }
    }
  }
}
