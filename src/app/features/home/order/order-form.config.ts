import {TranslationKey} from '@core/i18n/translations';
import {OrderField} from './order.model';
import {NAME_MAX_LENGTH} from './validation.constants';

export interface OrderFormField {
  name: OrderField;
  id: string;
  type: 'text' | 'tel';
  placeholder: TranslationKey;
  autocomplete?: string;
  inputMode?: string;
  maxLength?: number;
  readonly?: boolean;
  normalize?: boolean;
}

export const ORDER_FORM_FIELDS: OrderFormField[] = [
  {name: 'order', id: 'burger', type: 'text', placeholder: 'order.productPlaceholder', readonly: true},
  {name: 'name', id: 'name', type: 'text', placeholder: 'order.namePlaceholder', autocomplete: 'name', maxLength: NAME_MAX_LENGTH, normalize: true},
  {name: 'phone', id: 'phone', type: 'tel', placeholder: 'order.phonePlaceholder', autocomplete: 'tel', inputMode: 'tel', normalize: true},
];
