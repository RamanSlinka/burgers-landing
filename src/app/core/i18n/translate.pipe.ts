import {inject, Pipe, PipeTransform} from '@angular/core';
import {LanguageService} from './language.service';
import {TranslationKey} from './translations';

// Impure: the key does not change on a language switch, so a pure pipe would keep the old text.
@Pipe({
  name: 'translate',
  pure: false
})
export class TranslatePipe implements PipeTransform {

  private languageService = inject(LanguageService);

  transform(key: TranslationKey): string {
    return this.languageService.translate(key);
  }
}
