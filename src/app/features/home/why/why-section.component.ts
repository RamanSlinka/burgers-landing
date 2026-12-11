import {ChangeDetectionStrategy, Component} from '@angular/core';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {SectionComponent} from '@shared/ui/section/section.component';
import {WHY_ITEMS} from '../data/why-items';
import {WhyCardComponent} from './why-card/why-card.component';

@Component({
  selector: 'app-why-section',
  templateUrl: './why-section.component.html',
  styleUrl: './why-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, SectionComponent, WhyCardComponent],
})
export class WhySectionComponent {
  protected readonly items = WHY_ITEMS;
}
