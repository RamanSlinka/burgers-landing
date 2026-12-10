import {Pipe, PipeTransform} from '@angular/core';
import {LanguageService} from './language.service';
import {TranslationKey} from './translations';

// Impure so the view picks up a new language without re-creating components
@Pipe({
    name: 't',
    pure: false,
    standalone: false
})
export class TranslatePipe implements PipeTransform {

  constructor(private languageService: LanguageService) {
  }

  transform(key: TranslationKey): string {
    return this.languageService.translate(key);
  }
}
