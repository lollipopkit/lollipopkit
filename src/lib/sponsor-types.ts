export const Currency = {
  CNY: 'CNY',
  USD: 'USD',
} as const

export type Currency = (typeof Currency)[keyof typeof Currency]

export interface Sponsorship {
  name: string
  currency: Currency
  /** Integer amount in minor units (cents / fen), matching D1 `amount_cents` and Stripe. */
  amountCents: number
  comment: string
}

export function isCurrency(value: unknown): value is Currency {
  return value === Currency.CNY || value === Currency.USD
}

export function isSponsorship(value: unknown): value is Sponsorship {
  if (typeof value !== 'object' || value === null) return false
  const record = value as Record<string, unknown>
  return (
    typeof record.name === 'string' &&
    record.name.trim().length > 0 &&
    isCurrency(record.currency) &&
    typeof record.amountCents === 'number' &&
    Number.isSafeInteger(record.amountCents) &&
    record.amountCents > 0 &&
    typeof record.comment === 'string'
  )
}
