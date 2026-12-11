import {ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {ThemeService} from '@core/theme/theme.service';
import {AmbientBackgroundComponent} from '@layout/ambient-background/ambient-background.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, AmbientBackgroundComponent],
})
export class AppComponent {
  private readonly themeService = inject(ThemeService);
  protected readonly isLight = computed(() => this.themeService.theme() === 'light');
}
