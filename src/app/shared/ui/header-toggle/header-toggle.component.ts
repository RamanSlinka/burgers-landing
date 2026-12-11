import {ChangeDetectionStrategy, Component, ElementRef, inject, input} from '@angular/core';
import {HeaderToggleWidth} from './header-toggle.model';

@Component({
  selector: 'button[appHeaderToggle], a[appHeaderToggle]',
  templateUrl: './header-toggle.component.html',
  styleUrl: './header-toggle.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.type]': `isButton ? 'button' : null`,
    '[class.wide]': `width() === 'wide'`,
  },
})
export class HeaderToggleComponent {
  protected readonly isButton = inject(ElementRef).nativeElement.tagName === 'BUTTON';

  // fixed widths, so the header does not shift when the text changes
  public readonly width = input<HeaderToggleWidth>('narrow');
}
