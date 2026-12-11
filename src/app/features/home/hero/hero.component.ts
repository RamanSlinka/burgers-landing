import {ChangeDetectionStrategy, Component, output} from '@angular/core';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {ButtonComponent} from '@shared/ui/button/button.component';

@Component({
  selector: 'section[appHero]',
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, ButtonComponent],
})
export class HeroComponent {
  public readonly menuRequested = output<void>();
}
