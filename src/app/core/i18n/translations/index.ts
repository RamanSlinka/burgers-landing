import {Language} from '../i18n.model';
import {en, TranslationKey} from './en';
import {ru} from './ru';
import {pl} from './pl';

export type {TranslationKey} from './en';

export const translations: Record<Language, Record<TranslationKey, string>> = {en, ru, pl};
