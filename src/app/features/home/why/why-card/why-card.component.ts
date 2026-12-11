import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {WhyItem} from '../../models/why-item.model';

@Component({
  selector: 'app-why-card',
  templateUrl: './why-card.component.html',
  styleUrl: './why-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe],
})
export class WhyCardComponent {
  public readonly item = input.required<WhyItem>();
}
