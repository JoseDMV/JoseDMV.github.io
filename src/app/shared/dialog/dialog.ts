import { DOCUMENT } from '@angular/common';
import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  output,
} from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { Icon } from '../icon/icon';

@Component({
  selector: 'dialog[appDialog]',
  imports: [Icon],
  templateUrl: './dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'detail-dialog',
    '(close)': 'onClose()',
    '(click)': 'onBackdrop($event)',
  },
})
export class DialogComponent {
  readonly open = input(false);
  readonly closeLabel = input.required<string>();
  readonly closed = output<void>();
  private readonly element = inject<ElementRef<HTMLDialogElement>>(ElementRef);
  private readonly document = inject(DOCUMENT);
  private previousOverflow: string | null = null;
  protected readonly t = inject(LanguageService).translate;

  constructor() {
    afterRenderEffect(() => {
      const dialog = this.element.nativeElement;
      if (this.open() && !dialog.open) {
        dialog.showModal();
        this.previousOverflow = this.document.body.style.overflow;
        this.document.body.style.overflow = 'hidden';
      } else if (!this.open() && dialog.open) {
        dialog.close();
      }
    });
    inject(DestroyRef).onDestroy(() => this.restoreScroll());
  }

  protected close(): void {
    this.element.nativeElement.close();
  }

  protected onClose(): void {
    this.restoreScroll();
    this.closed.emit();
  }

  protected onBackdrop(event: MouseEvent): void {
    const dialog = this.element.nativeElement;
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      dialog.close();
    }
  }

  private restoreScroll(): void {
    if (this.previousOverflow === null) return;
    this.document.body.style.overflow = this.previousOverflow;
    this.previousOverflow = null;
  }
}
