import {ChangeDetectionStrategy, Component, input} from '@angular/core';

@Component({
  selector: 'button[appMenuToggle]',
  templateUrl: './menu-toggle.component.html',
  styleUrl: './menu-toggle.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'type': 'button',
    '[attr.aria-expanded]': 'expanded()',
  },
})
export class MenuToggleComponent {
  public readonly expanded = input(false);
}
