import {ChangeDetectionStrategy, Component, input} from '@angular/core';

@Component({
  selector: 'app-logo',
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {'[class.shrink-on-phones]': 'shrinkOnPhones()'},
})
export class LogoComponent {
  public readonly shrinkOnPhones = input(false);
}
