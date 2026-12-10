import {ChangeDetectionStrategy, Component, input} from '@angular/core';

@Component({
  selector: 'header[appSiteHeader]',
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.compact]': 'compact()',
  },
})
export class SiteHeaderComponent {
  public readonly compact = input(false);
}
