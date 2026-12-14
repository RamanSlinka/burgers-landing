import {ChangeDetectionStrategy, Component, computed, inject, output} from '@angular/core';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {ThemeService} from '@core/theme/theme.service';
import {ButtonComponent} from '@shared/ui/button/button.component';
import {FlamesComponent} from './flames/flames.component';

@Component({
  selector: 'section[appHero]',
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, ButtonComponent, FlamesComponent],
})
export class HeroComponent {
  private readonly themeService = inject(ThemeService);

  public readonly menuRequested = output<void>();
  protected readonly isDark = computed(() => this.themeService.theme() === 'dark');
}
