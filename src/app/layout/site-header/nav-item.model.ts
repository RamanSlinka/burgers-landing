import {TranslationKey} from '@core/i18n/translations';

export interface NavItem<Id extends string = string> {
  id: Id;
  label: TranslationKey;
}
