export interface Currency {
  symbol: string;
  code: string;
}

// units of each currency per 1 USD
export type Rates = Record<string, number>;

// Response of open.er-api.com as it comes over the wire.
// Field names match the API's JSON (snake_case) and must not be renamed: HttpClient does not map names,
// so a camelCase field here would always be undefined. It is mapped to CachedRates right after loading.
export interface ExchangeRatesResponseDto {
  result: string;
  time_next_update_unix: number;
  rates: Rates;
}

export interface CachedRates {
  rates: Rates;
  // ms
  expires: number;
}
