import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {Technology} from '../models/technology.model';

@Component({
  selector: 'app-tech-card',
  templateUrl: './tech-card.component.html',
  styleUrl: './tech-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe],
})
export class TechCardComponent {
  public readonly technology = input.required<Technology>();
}
