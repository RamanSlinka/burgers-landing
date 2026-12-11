import {inject, Pipe, PipeTransform} from '@angular/core';
import {LanguageService} from './language.service';
import {TranslationKey} from './translations';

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
