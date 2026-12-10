import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {NavItem} from '../nav-item.model';

@Component({
  selector: 'nav[appSiteNav]',
  templateUrl: './site-nav.component.html',
  styleUrl: './site-nav.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe],
  host: {
    '[class.open]': 'open()',
  },
})
export class SiteNavComponent<Id extends string = string> {
  public readonly items = input.required<NavItem<Id>[]>();
  public readonly activeId = input<Id | null>(null);
  public readonly open = input(false);
  public readonly navigate = output<Id>();

  public select(event: MouseEvent, id: Id) {
    event.preventDefault();
    this.navigate.emit(id);
  }
}
