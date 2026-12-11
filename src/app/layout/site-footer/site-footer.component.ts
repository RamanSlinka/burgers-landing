import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {LogoComponent} from '@shared/ui/logo/logo.component';

@Component({
  selector: 'footer[appSiteFooter]',
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, TranslatePipe, LogoComponent],
})
export class SiteFooterComponent {
}
