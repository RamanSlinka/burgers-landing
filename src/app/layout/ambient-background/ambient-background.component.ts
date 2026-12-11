import {ChangeDetectionStrategy, Component} from '@angular/core';
import {EMBER_COUNT, EMBER_SEED} from './ambient-background.config';
import {createEmbers} from './embers.helpers';

@Component({
  selector: 'app-ambient-background',
  templateUrl: './ambient-background.component.html',
  styleUrl: './ambient-background.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
  },
})
export class AmbientBackgroundComponent {
  protected readonly embers = createEmbers(EMBER_COUNT, EMBER_SEED);
}
