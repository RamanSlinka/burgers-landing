import {Injectable} from '@angular/core';
import {StorageKey} from './storage-keys';

// localStorage throws in some private modes and when full; the site must keep working then
@Injectable({
  providedIn: 'root'
})
export class StorageService {

  public get(key: StorageKey): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  public set(key: StorageKey, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {
    }
  }

  public getJson<T>(key: StorageKey): T | null {
    const value = this.get(key);
    if (value === null) {
      return null;
    }
    try {
      return JSON.parse(value) as T;
    } catch {
      return null;
    }
  }

  public setJson(key: StorageKey, value: unknown) {
    this.set(key, JSON.stringify(value));
  }
}
