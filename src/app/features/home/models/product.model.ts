import {TranslationKey} from '@core/i18n/translations';

export interface Product {
  image: string;
  title: TranslationKey;
  text: TranslationKey;
  basePrice: number;
  grams: number;
}
