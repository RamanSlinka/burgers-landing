import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {LanguageSwitchComponent} from '@layout/language-switch/language-switch.component';
import {SiteHeaderComponent} from '@layout/site-header/site-header.component';
import {ThemeSwitchComponent} from '@layout/theme-switch/theme-switch.component';
import {ButtonComponent} from '@shared/ui/button/button.component';
import {LogoComponent} from '@shared/ui/logo/logo.component';
import {PROJECT_FEATURES} from './data/features';
import {PROJECT_LINKS} from './data/project-links';
import {TECHNOLOGIES} from './data/technologies';
import {TechCardComponent} from './tech-card/tech-card.component';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, TranslatePipe, LanguageSwitchComponent, SiteHeaderComponent, ButtonComponent, LogoComponent, TechCardComponent, ThemeSwitchComponent],
})
export class AboutComponent {
  protected readonly features = PROJECT_FEATURES;
  protected readonly technologies = TECHNOLOGIES;
  protected readonly links = PROJECT_LINKS;
}
