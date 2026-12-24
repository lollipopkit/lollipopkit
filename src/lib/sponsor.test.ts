import test from 'node:test'
import assert from 'node:assert/strict'
import {
  Currency,
  formatSponsorAmount,
  isSponsorship,
  sortSponsorshipsByAmount,
  sponsorships,
  type Sponsorship,
} from './sponsor.ts'

test('static sponsorships conform to schema and include latest entries', () => {
  assert.ok(sponsorships.length >= 32)
  for (const entry of sponsorships) {
    assert.equal(isSponsorship(entry), true, `invalid entry: ${JSON.stringify(entry)}`)
  }

  assert.deepEqual(sponsorships.slice(-3), [
    { name: '*涛', currency: Currency.CNY, amountCents: 10000, comment: '' },
    { name: '*汉', currency: Currency.CNY, amountCents: 1000, comment: '' },
    { name: '*颜', currency: Currency.CNY, amountCents: 500, comment: '' },
  ])
})

test('isSponsorship validates fields strictly', () => {
  assert.equal(
    isSponsorship({ name: '*涛', currency: Currency.CNY, amountCents: 10000, comment: 'hi' }),
    true,
  )
  assert.equal(isSponsorship(null), false)
  assert.equal(
    isSponsorship({ name: '', currency: Currency.CNY, amountCents: 100, comment: '' }),
    false,
  )
  assert.equal(
    isSponsorship({ name: '   ', currency: Currency.CNY, amountCents: 100, comment: '' }),
    false,
  )
  assert.equal(
    isSponsorship({ name: 'A', currency: 'EUR', amountCents: 100, comment: '' }),
    false,
  )
  assert.equal(
    isSponsorship({ name: 'A', currency: Currency.CNY, amountCents: 8.88, comment: '' }),
    false,
  )
  assert.equal(
    isSponsorship({ name: 'A', currency: Currency.CNY, amountCents: Number.MAX_SAFE_INTEGER + 1, comment: '' }),
    false,
  )
  assert.equal(
    isSponsorship({ name: 'A', currency: Currency.CNY, amountCents: 0, comment: '' }),
    false,
  )
  assert.equal(
    isSponsorship({ name: 'A', currency: Currency.CNY, amountCents: -100, comment: '' }),
    false,
  )
  assert.equal(
    isSponsorship({ name: 'A', currency: Currency.CNY, amountCents: 100, comment: null }),
    false,
  )
  assert.equal(
    isSponsorship({ name: 'A', currency: Currency.CNY, amountCents: 100 }),
    false,
  )
})

test('formatSponsorAmount formats integer minor units without floating-point drift', () => {
  assert.equal(formatSponsorAmount(0), '0')
  assert.equal(formatSponsorAmount(-0.5), '0')
  assert.equal(formatSponsorAmount(5), '0.05')
  assert.equal(formatSponsorAmount(50), '0.50')
  assert.equal(formatSponsorAmount(100), '1')
  assert.equal(formatSponsorAmount(500), '5')
  assert.equal(formatSponsorAmount(10000), '100')
  assert.equal(formatSponsorAmount(250), '2.50')
  assert.equal(formatSponsorAmount(105), '1.05')
  assert.equal(formatSponsorAmount(888), '8.88')
  assert.equal(formatSponsorAmount(6666), '66.66')
})

test('sortSponsorshipsByAmount sorts descending by CNY value and preserves duplicate-name arrival order', () => {
  const input: Sponsorship[] = [
    { name: '*宇', currency: Currency.CNY, amountCents: 500, comment: 'first' },
    { name: 'USD5', currency: Currency.USD, amountCents: 500, comment: '' },
    { name: '*宇', currency: Currency.CNY, amountCents: 500, comment: 'second' },
    { name: 'CNY100', currency: Currency.CNY, amountCents: 10000, comment: '' },
  ]

  const sorted = sortSponsorshipsByAmount(input)
  assert.deepEqual(
    sorted.map((s) => `${s.name}:${s.comment}`),
    ['CNY100:', 'USD5:', '*宇:first', '*宇:second'],
  )
})
