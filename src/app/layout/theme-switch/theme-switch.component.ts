import {ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {ThemeService} from '@core/theme/theme.service';
import {HeaderToggleComponent} from '@shared/ui/header-toggle/header-toggle.component';
import {IconComponent} from '@shared/ui/icon/icon.component';

@Component({
  selector: 'app-theme-switch',
  templateUrl: './theme-switch.component.html',
  styleUrl: './theme-switch.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, HeaderToggleComponent, IconComponent],
})
export class ThemeSwitchComponent {
  protected readonly themeService = inject(ThemeService);
  protected readonly isDark = computed(() => this.themeService.theme() === 'dark');
}
