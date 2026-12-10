import {ChangeDetectionStrategy, Component, input} from '@angular/core';

@Component({
  selector: 'button[appButton], a[appButton]',
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    // feature styles still target .button (e.g. .button.product-button)
    'class': 'button',
    '[attr.aria-busy]': 'loading() || null',
  },
})
export class ButtonComponent {
  public readonly loading = input(false);
}
