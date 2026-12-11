import {ChangeDetectionStrategy, Component, output} from '@angular/core';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {SectionComponent} from '@shared/ui/section/section.component';
import {PRODUCTS} from '../data/products';
import {Product} from '../models/product.model';
import {ProductCardComponent} from './product-card/product-card.component';

@Component({
  selector: 'app-products-section',
  templateUrl: './products-section.component.html',
  styleUrl: './products-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, SectionComponent, ProductCardComponent],
})
export class ProductsSectionComponent {
  public readonly orderRequested = output<Product>();
  protected readonly products = PRODUCTS;
}
