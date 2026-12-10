export const STORAGE_KEYS = {
  language: 'language',
  currency: 'currency',
  rates: 'rates',
} as const;

export type StorageKey = typeof STORAGE_KEYS[keyof typeof STORAGE_KEYS];
