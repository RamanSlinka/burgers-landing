import {TranslationKey} from '@core/i18n/translations';
import {FieldErrorMessages} from '@shared/helpers/form.helpers';
import {OrderField} from './order.model';

export const NAME_MIN_LENGTH = 2;
export const NAME_MAX_LENGTH = 50;

// letters of any alphabet; words may be joined by a single space, hyphen or apostrophe
export const NAME_PATTERN = /^\p{L}+(?:[ '’-]\p{L}+)*$/u;

// optional leading +, then 9–15 digits that may be separated by spaces, hyphens or brackets
export const PHONE_PATTERN = /^\+?(?:[\s()-]*\d){9,15}[\s()-]*$/;

// checked in this order, so the first matching message is shown
export const ORDER_FIELD_ERRORS: Record<OrderField, FieldErrorMessages<TranslationKey>> = {
  order: [['required', 'validation.order.required']],
  name: [
    ['required', 'validation.name.required'],
    ['minlength', 'validation.name.minlength'],
    ['maxlength', 'validation.name.maxlength'],
    ['pattern', 'validation.name.pattern'],
  ],
  phone: [
    ['required', 'validation.phone.required'],
    ['pattern', 'validation.phone.pattern'],
  ],
};
