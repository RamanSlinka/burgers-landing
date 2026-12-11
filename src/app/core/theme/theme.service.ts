import {effect, inject, Injectable, signal} from '@angular/core';
import {StorageService} from '@core/storage/storage.service';
import {STORAGE_KEYS} from '@core/storage/storage-keys';
import {DEFAULT_THEME, THEMES} from './theme.config';
import {Theme} from './theme.model';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly storage = inject(StorageService);
  private readonly current = signal<Theme>(this.getInitialTheme());

  public readonly theme = this.current.asReadonly();

  constructor() {
    effect(() => document.documentElement.dataset['theme'] = this.current());
  }

  public toggleTheme() {
    const index = THEMES.indexOf(this.current());
    this.setTheme(THEMES[(index + 1) % THEMES.length]);
  }

  public setTheme(theme: Theme) {
    this.current.set(theme);
    this.storage.set(STORAGE_KEYS.theme, theme);
  }

  private getInitialTheme(): Theme {
    const saved = this.storage.get(STORAGE_KEYS.theme);
    return THEMES.find(theme => theme === saved) ?? DEFAULT_THEME;
  }
}
