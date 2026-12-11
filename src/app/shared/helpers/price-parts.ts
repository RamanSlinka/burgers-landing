export interface PriceParts {
  amount: string;
  currency: string;
}

const AMOUNT_PART_TYPES = ['minusSign', 'integer', 'group', 'decimal', 'fraction'];

// Intl puts the sign before or after the number depending on the locale; the site always shows "amount currency"
export function toPriceParts(formatter: Intl.NumberFormat, value: number): PriceParts {
  const parts = formatter.formatToParts(value);
  return {
    amount: parts.filter(part => AMOUNT_PART_TYPES.includes(part.type)).map(part => part.value).join(''),
    currency: parts.find(part => part.type === 'currency')?.value ?? '',
  };
}

// non-breaking space keeps the amount and the currency on one line
export function priceText(price: PriceParts): string {
  return price.amount + ' ' + price.currency;
}
