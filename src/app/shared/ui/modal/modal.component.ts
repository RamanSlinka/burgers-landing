import {AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, input, output, viewChild} from '@angular/core';
import {FOCUSABLE_SELECTOR} from './modal.constants';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'close()',
  },
})
export class ModalComponent implements AfterViewInit {
  public readonly labelledBy = input.required<string>();
  public readonly closeLabel = input.required<string>();
  public readonly closed = output<void>();

  private readonly dialog = viewChild.required<ElementRef<HTMLElement>>('dialog');

  ngAfterViewInit() {
    const dialog = this.dialog().nativeElement;
    const target = dialog.querySelector<HTMLElement>('[data-autofocus]') ?? this.focusable()[0];
    target?.focus();
  }

  public close() {
    this.closed.emit();
  }

  public trapFocus(event: KeyboardEvent) {
    const elements = this.focusable();
    if (event.key !== 'Tab' || !elements.length) {
      return;
    }
    const first = elements[0];
    const last = elements[elements.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      last.focus();
      event.preventDefault();
    } else if (!event.shiftKey && document.activeElement === last) {
      first.focus();
      event.preventDefault();
    }
  }

  private focusable(): HTMLElement[] {
    return [...this.dialog().nativeElement.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)];
  }
}
