import { Currency, type Sponsorship } from './sponsor-types.ts'

export { Currency, isCurrency, isSponsorship, type Sponsorship } from './sponsor-types.ts'

export const alipayUrl = 'https://qr.alipay.com/tsx12409viy4mxl5suqtjae'
export const supportEmail = 'support@lollipopkit.com'
export const turnstileSiteKey = '0x4AAAAAAG7wCH2D5mBdq6-u'

/** Historical sponsorships recorded before Stripe auto-sync; order reflects arrival. */
export const sponsorships: Sponsorship[] = [
  { name: '加油', currency: Currency.CNY, amountCents: 500, comment: '' },
  { name: '*玮', currency: Currency.CNY, amountCents: 500, comment: '' },
  { name: 'Eufat', currency: Currency.CNY, amountCents: 3000, comment: '' },
  { name: 'Luke Egan', currency: Currency.USD, amountCents: 500, comment: '' },
  { name: 'Ludwig Risse', currency: Currency.USD, amountCents: 5000, comment: '' },
  { name: '陈归归', currency: Currency.CNY, amountCents: 3000, comment: '' },
  { name: 'Integral', currency: Currency.USD, amountCents: 1000, comment: '' },
  { name: 'Paul Hoffmann', currency: Currency.USD, amountCents: 500, comment: '' },
  { name: 'Carlos lee zhuo', currency: Currency.USD, amountCents: 1000, comment: '' },
  { name: 'Zhangzhi Hu', currency: Currency.USD, amountCents: 1000, comment: '' },
  { name: '「小白」客栈', currency: Currency.USD, amountCents: 3000, comment: '' },
  { name: '**芊', currency: Currency.CNY, amountCents: 500, comment: '' },
  { name: 'Sunny', currency: Currency.USD, amountCents: 1000, comment: '' },
  { name: 'Nextstrain', currency: Currency.CNY, amountCents: 5000, comment: '' },
  { name: 'Soul', currency: Currency.CNY, amountCents: 5500, comment: '' },
  { name: '洛烟', currency: Currency.CNY, amountCents: 5000, comment: '' },
  { name: '*泽', currency: Currency.CNY, amountCents: 18800, comment: '' },
  { name: '**彬', currency: Currency.CNY, amountCents: 1000, comment: '' },
  { name: 'Dirichlet', currency: Currency.CNY, amountCents: 28800, comment: '' },
  { name: 'Christian Schick', currency: Currency.USD, amountCents: 700, comment: '' },
  { name: '*邦', currency: Currency.CNY, amountCents: 100, comment: '' },
  { name: '**杭', currency: Currency.CNY, amountCents: 888, comment: '' },
  { name: 'Maxi Barg', currency: Currency.USD, amountCents: 2000, comment: '' },
  { name: 'CR4SH3UR', currency: Currency.USD, amountCents: 1000, comment: '' },
  { name: '*宇', currency: Currency.CNY, amountCents: 1800, comment: '' },
  { name: '**阳', currency: Currency.CNY, amountCents: 6666, comment: '' },
  { name: '*龙', currency: Currency.CNY, amountCents: 5000, comment: '' },
  { name: 'Daniel', currency: Currency.USD, amountCents: 2000, comment: '' },
  { name: '**宇', currency: Currency.CNY, amountCents: 500, comment: '' },
  { name: '*涛', currency: Currency.CNY, amountCents: 10000, comment: '' },
  { name: '*汉', currency: Currency.CNY, amountCents: 1000, comment: '' },
  { name: '*颜', currency: Currency.CNY, amountCents: 500, comment: '' },
]

/** Approximate CNY exchange rates scaled by 10 for exact integer sorting. */
const cnyRateTenths: Record<Currency, number> = {
  [Currency.CNY]: 10,
  [Currency.USD]: 72,
}

/** Descending by approximate CNY value; equal amounts keep arrival order. */
export function sortSponsorshipsByAmount(list: readonly Sponsorship[]): Sponsorship[] {
  return [...list].sort(
    (a, b) => b.amountCents * cnyRateTenths[b.currency] - a.amountCents * cnyRateTenths[a.currency],
  )
}

export function formatSponsorAmount(amountCents: number): string {
  const cents = Math.trunc(amountCents)
  const sign = cents < 0 ? '-' : ''
  const abs = Math.abs(cents)
  const whole = Math.floor(abs / 100)
  const fraction = abs % 100
  return fraction === 0 ? `${sign}${whole}` : `${sign}${whole}.${String(fraction).padStart(2, '0')}`
}
