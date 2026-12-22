export interface Sponsorship {
  name: string
  currency: 'CNY' | 'USD'
  amount: number
}

export const alipayUrl = 'https://qr.alipay.com/tsx12409viy4mxl5suqtjae'
export const supportEmail = 'support@lollipopkit.com'
export const turnstileSiteKey = '0x4AAAAAAG7wCH2D5mBdq6-u'

/** Historical sponsorships recorded before Stripe auto-sync; order reflects arrival. */
export const sponsorships: Sponsorship[] = [
  { name: '加油', currency: 'CNY', amount: 5 },
  { name: '*玮', currency: 'CNY', amount: 5 },
  { name: 'Eufat', currency: 'CNY', amount: 30 },
  { name: 'Luke Egan', currency: 'USD', amount: 5 },
  { name: 'Ludwig Risse', currency: 'USD', amount: 50 },
  { name: '陈归归', currency: 'CNY', amount: 30 },
  { name: 'Integral', currency: 'USD', amount: 10 },
  { name: 'Paul Hoffmann', currency: 'USD', amount: 5 },
  { name: 'Carlos lee zhuo', currency: 'USD', amount: 10 },
  { name: 'Zhangzhi Hu', currency: 'USD', amount: 10 },
  { name: '「小白」客栈', currency: 'USD', amount: 30 },
  { name: '**芊', currency: 'CNY', amount: 5 },
  { name: 'Sunny', currency: 'USD', amount: 10 },
  { name: 'Nextstrain', currency: 'CNY', amount: 50 },
  { name: 'Soul', currency: 'CNY', amount: 55 },
  { name: '洛烟', currency: 'CNY', amount: 50 },
  { name: '*泽', currency: 'CNY', amount: 188 },
  { name: '**彬', currency: 'CNY', amount: 10 },
  { name: 'Dirichlet', currency: 'CNY', amount: 288 },
  { name: 'Christian Schick', currency: 'USD', amount: 7 },
  { name: '*邦', currency: 'CNY', amount: 1 },
  { name: '**杭', currency: 'CNY', amount: 8.88 },
  { name: 'Maxi Barg', currency: 'USD', amount: 20 },
  { name: 'CR4SH3UR', currency: 'USD', amount: 10 },
  { name: '*宇', currency: 'CNY', amount: 18 },
  { name: '**阳', currency: 'CNY', amount: 66.66 },
  { name: '*龙', currency: 'CNY', amount: 50 },
  { name: 'Daniel', currency: 'USD', amount: 20 },
  { name: '**宇', currency: 'CNY', amount: 5 },
]

const cnyRate: Record<Sponsorship['currency'], number> = {
  CNY: 1,
  USD: 7.2,
}

/** Descending by approximate CNY value; equal amounts keep arrival order. */
export function sortSponsorshipsByAmount(list: readonly Sponsorship[]): Sponsorship[] {
  return [...list].sort(
    (a, b) => b.amount * cnyRate[b.currency] - a.amount * cnyRate[a.currency],
  )
}

export function formatSponsorAmount(amount: number): string {
  return Number.isInteger(amount) ? String(amount) : amount.toFixed(2)
}
