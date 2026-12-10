import {Currency, Rates} from './currency.model';

export const CURRENCIES: Currency[] = [
  {symbol: '$', code: 'USD'},
  {symbol: 'PLN', code: 'PLN'},
  {symbol: 'BYN', code: 'BYN'},
  {symbol: '€', code: 'EUR'},
];

export const FALLBACK_RATES: Rates = {USD: 1, PLN: 4.1, BYN: 3.05, EUR: 0.92};

export const RATES_URL = 'https://open.er-api.com/v6/latest/USD';
