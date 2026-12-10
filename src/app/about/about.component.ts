import {Component, ChangeDetectionStrategy} from '@angular/core';
import {TranslationKey} from "@core/i18n/translations";
import {RouterLink} from '@angular/router';
import {LanguageSwitchComponent} from '../language-switch/language-switch.component';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {ButtonComponent} from '@shared/ui/button/button.component';
import {LogoComponent} from '@shared/ui/logo/logo.component';

interface technology {
  name: string;
  description: TranslationKey;
}

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterLink, LanguageSwitchComponent, TranslatePipe, ButtonComponent, LogoComponent]
})
export class AboutComponent {

  public features: TranslationKey[] = [
    'about.feature.menu',
    'about.feature.currency',
    'about.feature.language',
    'about.feature.order',
  ]

  public technologies: technology[] = [
    {name: 'Angular 22', description: 'about.tech.angular'},
    {name: 'TypeScript', description: 'about.tech.typescript'},
    {name: 'RxJS', description: 'about.tech.rxjs'},
    {name: 'Angular Forms', description: 'about.tech.forms'},
    {name: 'Angular HttpClient', description: 'about.tech.http'},
    {name: 'i18n', description: 'about.tech.i18n'},
    {name: 'Exchange rates', description: 'about.tech.rates'},
    {name: 'CI/CD', description: 'about.tech.deploy'},
  ]
}
