import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {HeaderToggleWidth} from './header-toggle.model';

@Component({
  selector: 'button[appHeaderToggle]',
  templateUrl: './header-toggle.component.html',
  styleUrl: './header-toggle.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'type': 'button',
    '[class.wide]': `width() === 'wide'`,
  },
})
export class HeaderToggleComponent {
  // fixed widths, so the header does not shift when the text changes
  public readonly width = input<HeaderToggleWidth>('narrow');
}
