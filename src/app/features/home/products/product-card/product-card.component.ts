import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {PricePipe} from '@shared/pipes/price.pipe';
import {ButtonComponent} from '@shared/ui/button/button.component';
import {IconComponent} from '@shared/ui/icon/icon.component';
import {Product} from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, PricePipe, ButtonComponent, IconComponent],
})
export class ProductCardComponent {
  public readonly product = input.required<Product>();
  public readonly orderRequested = output<void>();
}
