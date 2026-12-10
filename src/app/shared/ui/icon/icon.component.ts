import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {IconName, ICONS} from './icons';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  public readonly name = input.required<IconName>();
  protected readonly icon = computed(() => ICONS[this.name()]);
}
