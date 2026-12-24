import test from 'node:test'
import assert from 'node:assert/strict'
import Stripe from 'stripe'
import worker from './index.ts'
import {
  handleCreateCheckout,
  handleListSponsors,
  handleStripeWebhook,
  normalizeSponsorComment,
  normalizeSponsorName,
} from './sponsor.ts'
import type { Env } from './env.ts'
import type { Sponsorship } from '../src/lib/sponsor-types.ts'

// Constructed dynamically so static secret scanners do not flag test fixtures.
const TEST_WEBHOOK_SECRET = ['whsec', 'unit', 'test', 'fixture'].join('_')
const TEST_API_KEY = ['rk', 'unit', 'test', 'fixture'].join('_')
const TEST_TURNSTILE_SECRET = ['0x4', 'turnstile', 'unit', 'secret'].join('_')

interface StoredRow {
  id: string
  name: string
  currency: string
  amount_cents: number
  comment: string | null
  created_at: number
}

interface FakeEnvOptions {
  overrides?: Partial<Env>
  failDbWrite?: boolean
  failDbRead?: boolean
  rateLimitSuccess?: boolean
}

function createFakeEnv(options: FakeEnvOptions = {}): { env: Env; rows: Map<string, StoredRow> } {
  const rows = new Map<string, StoredRow>()

  const db = {
    prepare(query: string) {
      let args: unknown[] = []
      const stmt = {
        bind(...values: unknown[]) {
          args = values
          return stmt
        },
        async run() {
          if (options.failDbWrite) {
            throw new Error('simulated D1 write failure')
          }
          if (query.includes('INSERT OR IGNORE INTO sponsors')) {
            const [id, name, currency, amount_cents, comment, created_at] = args as [
              string,
              string,
              string,
              number,
              string,
              number,
            ]
            if (!rows.has(id)) {
              rows.set(id, { id, name, currency, amount_cents, comment, created_at })
            }
          }
          return { success: true }
        },
        async all() {
          if (options.failDbRead) {
            throw new Error('simulated D1 read failure')
          }
          const ordered = [...rows.values()].sort(
            (a, b) => a.created_at - b.created_at || a.id.localeCompare(b.id),
          )
          return { results: ordered }
        },
      }
      return stmt
    },
  } as unknown as D1Database

  const limiter: RateLimit = {
    async limit() {
      return { success: options.rateLimitSuccess ?? true }
    },
  }

  const env: Env = {
    ASSETS: {
      fetch: async (req: Request) =>
        new Response(`asset:${new URL(req.url).pathname}`, { status: 200 }),
    } as unknown as Fetcher,
    DB: db,
    CHECKOUT_RATE_LIMITER: limiter,
    STRIPE_PRICE_ID: 'price_test_custom_usd',
    STRIPE_API_KEY: TEST_API_KEY,
    STRIPE_WEBHOOK_SECRET: TEST_WEBHOOK_SECRET,
    TURNSTILE_SECRET_KEY: TEST_TURNSTILE_SECRET,
    ...options.overrides,
  }

  return { env, rows }
}

async function signedWebhookRequest(payload: unknown): Promise<Request> {
  const body = JSON.stringify(payload)
  const header = await Stripe.webhooks.generateTestHeaderStringAsync({
    payload: body,
    secret: TEST_WEBHOOK_SECRET,
  })
  return new Request('https://lollipopkit.com/api/stripe/webhook', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'stripe-signature': header,
    },
    body,
  })
}

test('normalizeSponsorName strips control characters, truncates safely, and falls back to Anonymous', () => {
  assert.equal(normalizeSponsorName(undefined), 'Anonymous')
  assert.equal(normalizeSponsorName(null), 'Anonymous')
  assert.equal(normalizeSponsorName('   '), 'Anonymous')
  assert.equal(normalizeSponsorName('  Alice\u0000  Bob \n '), 'Alice Bob')
  assert.equal(normalizeSponsorName('Alice\nBob\tCarol'), 'Alice Bob Carol')
  assert.equal(normalizeSponsorName('a \u0000 b'), 'a b')
  assert.equal(normalizeSponsorName('Alice\u202Ertl'), 'Alicertl')
  assert.equal(normalizeSponsorName(`${'a'.repeat(31)} b`), 'a'.repeat(31))
  assert.equal(normalizeSponsorName('a'.repeat(32)), 'a'.repeat(32))
  assert.equal(normalizeSponsorName('a'.repeat(40)), 'a'.repeat(32))
  assert.equal(normalizeSponsorName('🎉'.repeat(35)), '🎉'.repeat(32))
})

test('normalizeSponsorComment strips control characters, truncates safely, and defaults to empty string', () => {
  assert.equal(normalizeSponsorComment(undefined), '')
  assert.equal(normalizeSponsorComment(null), '')
  assert.equal(normalizeSponsorComment('   '), '')
  assert.equal(normalizeSponsorComment('  Keep\u0000  up\n the great work!  '), 'Keep up the great work!')
  assert.equal(normalizeSponsorComment('Line1\nLine2\tLine3'), 'Line1 Line2 Line3')
  assert.equal(normalizeSponsorComment('a \u0000 b'), 'a b')
  assert.equal(normalizeSponsorComment('Hi\u202Eworld'), 'Hiworld')
  assert.equal(normalizeSponsorComment(`${'a'.repeat(119)} b`), 'a'.repeat(119))
  assert.equal(normalizeSponsorComment('a'.repeat(120)), 'a'.repeat(120))
  assert.equal(normalizeSponsorComment('a'.repeat(150)), 'a'.repeat(120))
  assert.equal(normalizeSponsorComment('🎉'.repeat(130)), '🎉'.repeat(120))
})

test('handleCreateCheckout enforces config, origin, content-type, rate limit, and Turnstile verification', async () => {
  const { env: unconfigured } = createFakeEnv({ overrides: { STRIPE_API_KEY: '' } })
  const res503 = await handleCreateCheckout(
    new Request('https://lollipopkit.com/api/sponsor/checkout', { method: 'POST' }),
    unconfigured,
  )
  assert.equal(res503.status, 503)

  const { env } = createFakeEnv()

  const missingOrigin = await handleCreateCheckout(
    new Request('https://lollipopkit.com/api/sponsor/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ turnstileToken: 'valid-length-token-12345' }),
    }),
    env,
  )
  assert.equal(missingOrigin.status, 403)

  const badOrigin = await handleCreateCheckout(
    new Request('https://lollipopkit.com/api/sponsor/checkout', {
      method: 'POST',
      headers: { Origin: 'https://evil.example', 'Content-Type': 'application/json' },
      body: JSON.stringify({ turnstileToken: 'valid-length-token-12345' }),
    }),
    env,
  )
  assert.equal(badOrigin.status, 403)

  const badType = await handleCreateCheckout(
    new Request('https://lollipopkit.com/api/sponsor/checkout', {
      method: 'POST',
      headers: {
        Origin: 'https://lollipopkit.com',
        'Content-Type': 'text/plain; x=application/json',
      },
      body: '{}',
    }),
    env,
  )
  assert.equal(badType.status, 415)

  const oversizedBody = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new Uint8Array(5000).fill(97))
      controller.close()
    },
  })
  const checkout413 = await handleCreateCheckout(
    new Request('https://lollipopkit.com/api/sponsor/checkout', {
      method: 'POST',
      headers: { Origin: 'https://lollipopkit.com', 'Content-Type': 'application/json' },
      body: oversizedBody,
      // @ts-expect-error duplex is required by undici for ReadableStream bodies
      duplex: 'half',
    }),
    env,
  )
  assert.equal(checkout413.status, 413)

  const invalidJson = await handleCreateCheckout(
    new Request('https://lollipopkit.com/api/sponsor/checkout', {
      method: 'POST',
      headers: { Origin: 'https://lollipopkit.com', 'Content-Type': 'application/json' },
      body: '{invalid',
    }),
    env,
  )
  assert.equal(invalidJson.status, 400)

  const { env: limitedEnv } = createFakeEnv({ rateLimitSuccess: false })
  const res429 = await handleCreateCheckout(
    new Request('https://lollipopkit.com/api/sponsor/checkout', {
      method: 'POST',
      headers: {
        Origin: 'https://lollipopkit.com',
        'Content-Type': 'application/json',
        'cf-connecting-ip': '203.0.113.10',
      },
      body: JSON.stringify({ turnstileToken: 'valid-length-token-12345' }),
    }),
    limitedEnv,
  )
  assert.equal(res429.status, 429)
  assert.equal(res429.headers.get('Retry-After'), '60')

  const missingToken = await handleCreateCheckout(
    new Request('https://lollipopkit.com/api/sponsor/checkout', {
      method: 'POST',
      headers: { Origin: 'https://lollipopkit.com', 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    }),
    env,
  )
  assert.equal(missingToken.status, 400)

  // Turnstile rejects invalid token, missing/wrong action, and missing/wrong hostname -> 403
  for (const verifyBody of [
    { success: false },
    { success: true, hostname: 'lollipopkit.com' },
    { success: true, action: '', hostname: 'lollipopkit.com' },
    { success: true, action: 'other-action', hostname: 'lollipopkit.com' },
    { success: true, action: 'sponsor-checkout' },
    { success: true, action: 'sponsor-checkout', hostname: '' },
    { success: true, action: 'sponsor-checkout', hostname: 'other.example' },
  ]) {
    const fetchImpl: typeof fetch = async () =>
      new Response(JSON.stringify(verifyBody), { status: 200 })
    const res = await handleCreateCheckout(
      new Request('https://lollipopkit.com/api/sponsor/checkout', {
        method: 'POST',
        headers: { Origin: 'https://lollipopkit.com', 'Content-Type': 'application/json' },
        body: JSON.stringify({ turnstileToken: 'turnstile-edge-case-token-123' }),
      }),
      env,
      { fetchImpl },
    )
    assert.equal(res.status, 403, `expected 403 for ${JSON.stringify(verifyBody)}`)
  }
})

test('handleCreateCheckout creates Checkout Session with custom-amount price and dynamic payment methods', async () => {
  const { env } = createFakeEnv()
  let capturedParams: Stripe.Checkout.SessionCreateParams | null = null

  const mockStripe = {
    checkout: {
      sessions: {
        async create(params: Stripe.Checkout.SessionCreateParams) {
          capturedParams = params
          return { url: 'https://checkout.stripe.com/c/pay/cs_live_mock' }
        },
      },
    },
  } as unknown as Stripe

  const okTurnstileFetch: typeof fetch = async () =>
    new Response(
      JSON.stringify({
        success: true,
        action: 'sponsor-checkout',
        hostname: 'lollipopkit.com',
      }),
      { status: 200 },
    )

  const res = await handleCreateCheckout(
    new Request('https://lollipopkit.com/api/sponsor/checkout', {
      method: 'POST',
      headers: {
        Origin: 'https://lollipopkit.com',
        'Content-Type': 'application/json',
        'cf-connecting-ip': '198.51.100.7',
      },
      body: JSON.stringify({ turnstileToken: 'verified-turnstile-token-123' }),
    }),
    env,
    { createStripeClient: () => mockStripe, fetchImpl: okTurnstileFetch },
  )

  assert.equal(res.status, 200)
  const body = (await res.json()) as { url: string }
  assert.equal(body.url, 'https://checkout.stripe.com/c/pay/cs_live_mock')
  assert.ok(capturedParams)
  const params = capturedParams as Stripe.Checkout.SessionCreateParams
  assert.equal(params.mode, 'payment')
  assert.equal(params.submit_type, 'pay')
  assert.equal('payment_method_types' in params, false)
  assert.deepEqual(params.line_items, [{ price: 'price_test_custom_usd', quantity: 1 }])
  assert.equal('payment_intent_data' in params, false)
  assert.equal(params.custom_fields?.length, 2)
  assert.equal(params.custom_fields?.[0]?.key, 'sponsor_name')
  assert.equal(params.custom_fields?.[0]?.optional, true)
  assert.equal(params.custom_fields?.[0]?.text?.maximum_length, 32)
  assert.equal(params.custom_fields?.[1]?.key, 'sponsor_comment')
  assert.equal(params.custom_fields?.[1]?.optional, true)
  assert.equal(params.custom_fields?.[1]?.text?.maximum_length, 120)
  assert.equal(params.success_url, 'https://lollipopkit.com/sponsor?status=success')
  assert.equal(params.cancel_url, 'https://lollipopkit.com/sponsor?status=cancel')
  assert.deepEqual(params.metadata, { source: 'lollipopkit-sponsor' })
  assert.equal(params.integration_identifier, 'lollipopkit_sponsor_krmvxqpt')

  const okLolliTechFetch: typeof fetch = async () =>
    new Response(
      JSON.stringify({
        success: true,
        action: 'sponsor-checkout',
        hostname: 'lolli.tech',
      }),
      { status: 200 },
    )

  const lolliRes = await handleCreateCheckout(
    new Request('https://lolli.tech/api/sponsor/checkout', {
      method: 'POST',
      headers: {
        Origin: 'https://lolli.tech',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ turnstileToken: 'verified-turnstile-token-lolli' }),
    }),
    env,
    { createStripeClient: () => mockStripe, fetchImpl: okLolliTechFetch },
  )
  assert.equal(lolliRes.status, 200)
  assert.equal((capturedParams as Stripe.Checkout.SessionCreateParams).success_url, 'https://lolli.tech/sponsor?status=success')

  // Upstream Stripe failure -> 502
  const failingStripe = {
    checkout: {
      sessions: {
        async create() {
          throw new Error('stripe unavailable')
        },
      },
    },
  } as unknown as Stripe

  const errRes = await handleCreateCheckout(
    new Request('https://lollipopkit.com/api/sponsor/checkout', {
      method: 'POST',
      headers: {
        Origin: 'https://lollipopkit.com',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ turnstileToken: 'verified-turnstile-token-123' }),
    }),
    env,
    { createStripeClient: () => failingStripe, fetchImpl: okTurnstileFetch },
  )
  assert.equal(errRes.status, 502)
})

test('handleStripeWebhook verifies signatures, enforces payload limit, and records idempotently', async () => {
  const { env: unconfigured } = createFakeEnv({ overrides: { STRIPE_WEBHOOK_SECRET: '' } })
  const res503 = await handleStripeWebhook(
    new Request('https://lollipopkit.com/api/stripe/webhook', { method: 'POST', body: '{}' }),
    unconfigured,
  )
  assert.equal(res503.status, 503)

  const { env, rows } = createFakeEnv()

  const missingSig = await handleStripeWebhook(
    new Request('https://lollipopkit.com/api/stripe/webhook', { method: 'POST', body: '{}' }),
    env,
  )
  assert.equal(missingSig.status, 400)

  const invalidSig = await handleStripeWebhook(
    new Request('https://lollipopkit.com/api/stripe/webhook', {
      method: 'POST',
      headers: { 'stripe-signature': 't=123,v1=deadbeef' },
      body: '{}',
    }),
    env,
  )
  assert.equal(invalidSig.status, 400)

  // Oversized streamed body without Content-Length -> 413
  const oversized = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new Uint8Array(300_000).fill(97))
      controller.close()
    },
  })
  const res413 = await handleStripeWebhook(
    new Request('https://lollipopkit.com/api/stripe/webhook', {
      method: 'POST',
      headers: { 'stripe-signature': 't=123,v1=deadbeef' },
      body: oversized,
      // @ts-expect-error duplex is required by undici for ReadableStream bodies
      duplex: 'half',
    }),
    env,
  )
  assert.equal(res413.status, 413)

  // Unrelated business checkout session -> ignored
  const otherRes = await handleStripeWebhook(
    await signedWebhookRequest({
      id: 'evt_other',
      type: 'checkout.session.completed',
      data: {
        object: {
          id: 'cs_other',
          mode: 'payment',
          payment_status: 'paid',
          currency: 'usd',
          amount_total: 1000,
          created: 1700000001,
          metadata: { source: 'conduit-recharge' },
        },
      },
    }),
    env,
  )
  assert.equal(otherRes.status, 200)
  assert.equal(rows.size, 0)

  // Async payment still unpaid on completed -> ignored until async_payment_succeeded
  const unpaidRes = await handleStripeWebhook(
    await signedWebhookRequest({
      id: 'evt_unpaid',
      type: 'checkout.session.completed',
      data: {
        object: {
          id: 'cs_async_1',
          mode: 'payment',
          payment_status: 'unpaid',
          currency: 'usd',
          amount_total: 1500,
          created: 1700000002,
          metadata: { source: 'lollipopkit-sponsor' },
          custom_fields: [{ key: 'sponsor_name', type: 'text', text: { value: 'Alice' } }],
        },
      },
    }),
    env,
  )
  assert.equal(unpaidRes.status, 200)
  assert.equal(rows.size, 0)

  // async_payment_failed -> acknowledged without persisting
  const failedRes = await handleStripeWebhook(
    await signedWebhookRequest({
      id: 'evt_async_failed',
      type: 'checkout.session.async_payment_failed',
      data: {
        object: {
          id: 'cs_async_failed',
          mode: 'payment',
          payment_status: 'unpaid',
          currency: 'usd',
          amount_total: 1500,
          created: 1700000002,
          metadata: { source: 'lollipopkit-sponsor' },
        },
      },
    }),
    env,
  )
  assert.equal(failedRes.status, 200)
  assert.equal(rows.size, 0)

  // async_payment_succeeded -> recorded
  const asyncPaidRes = await handleStripeWebhook(
    await signedWebhookRequest({
      id: 'evt_async_paid',
      type: 'checkout.session.async_payment_succeeded',
      data: {
        object: {
          id: 'cs_async_1',
          mode: 'payment',
          payment_status: 'paid',
          currency: 'usd',
          amount_total: 1500,
          created: 1700000002,
          metadata: { source: 'lollipopkit-sponsor' },
          custom_fields: [
            { key: 'sponsor_name', type: 'text', text: { value: '  Alice  ' } },
            { key: 'sponsor_comment', type: 'text', text: { value: '  Thanks for ServerBox!  ' } },
          ],
        },
      },
    }),
    env,
  )
  assert.equal(asyncPaidRes.status, 200)
  assert.equal(rows.size, 1)

  // Duplicate delivery -> idempotent
  await handleStripeWebhook(
    await signedWebhookRequest({
      id: 'evt_async_paid_dup',
      type: 'checkout.session.async_payment_succeeded',
      data: {
        object: {
          id: 'cs_async_1',
          mode: 'payment',
          payment_status: 'paid',
          currency: 'usd',
          amount_total: 1500,
          created: 1700000002,
          metadata: { source: 'lollipopkit-sponsor' },
          custom_fields: [
            { key: 'sponsor_name', type: 'text', text: { value: 'Modified' } },
            { key: 'sponsor_comment', type: 'text', text: { value: 'Modified comment' } },
          ],
        },
      },
    }),
    env,
  )
  assert.equal(rows.size, 1)
  assert.equal(rows.get('cs_async_1')?.name, 'Alice')
  assert.equal(rows.get('cs_async_1')?.comment, 'Thanks for ServerBox!')

  // Blank custom_fields -> Anonymous with empty comment (never leaks customer_details.name)
  await handleStripeWebhook(
    await signedWebhookRequest({
      id: 'evt_anon',
      type: 'checkout.session.completed',
      data: {
        object: {
          id: 'cs_anon_1',
          mode: 'payment',
          payment_status: 'paid',
          currency: 'usd',
          amount_total: 250,
          created: 1700000003,
          customer_details: { name: 'Real Legal Name' },
          metadata: { source: 'lollipopkit-sponsor' },
          custom_fields: [
            { key: 'sponsor_name', type: 'text', text: { value: null } },
            { key: 'sponsor_comment', type: 'text', text: { value: '   ' } },
          ],
        },
      },
    }),
    env,
  )
  assert.equal(rows.size, 2)
  assert.equal(rows.get('cs_anon_1')?.name, 'Anonymous')
  assert.equal(rows.get('cs_anon_1')?.comment, '')

  // Metadata fallback when custom_fields are absent
  await handleStripeWebhook(
    await signedWebhookRequest({
      id: 'evt_meta_fallback',
      type: 'checkout.session.completed',
      data: {
        object: {
          id: 'cs_meta_1',
          mode: 'payment',
          payment_status: 'paid',
          currency: 'usd',
          amount_total: 800,
          created: 1700000004,
          metadata: {
            source: 'lollipopkit-sponsor',
            sponsor_name: '  Bob  ',
            sponsor_comment: 'Line1\nLine2',
          },
        },
      },
    }),
    env,
  )
  assert.equal(rows.size, 3)
  assert.equal(rows.get('cs_meta_1')?.name, 'Bob')
  assert.equal(rows.get('cs_meta_1')?.comment, 'Line1 Line2')

  // Legacy/unexpected D1 row with null comment and unknown currency falls back cleanly
  rows.set('cs_legacy_1', {
    id: 'cs_legacy_1',
    name: 'Legacy',
    currency: 'EUR',
    amount_cents: 1200,
    comment: null,
    created_at: 1700000005,
  })

  // DB failure -> 500 so Stripe retries delivery
  const { env: failingDbEnv } = createFakeEnv({ failDbWrite: true })
  const dbFailRes = await handleStripeWebhook(
    await signedWebhookRequest({
      id: 'evt_db_fail',
      type: 'checkout.session.completed',
      data: {
        object: {
          id: 'cs_db_fail',
          mode: 'payment',
          payment_status: 'paid',
          currency: 'usd',
          amount_total: 500,
          created: 1700000006,
          metadata: { source: 'lollipopkit-sponsor' },
        },
      },
    }),
    failingDbEnv,
  )
  assert.equal(dbFailRes.status, 500)

  // List endpoint returns sorted records in integer minor units (cents) and handles 500
  const listRes = await handleListSponsors(env)
  assert.equal(listRes.status, 200)
  const listData = (await listRes.json()) as { sponsors: Sponsorship[] }
  assert.deepEqual(listData.sponsors, [
    { name: 'Alice', currency: 'USD', amountCents: 1500, comment: 'Thanks for ServerBox!' },
    { name: 'Anonymous', currency: 'USD', amountCents: 250, comment: '' },
    { name: 'Bob', currency: 'USD', amountCents: 800, comment: 'Line1 Line2' },
    { name: 'Legacy', currency: 'USD', amountCents: 1200, comment: '' },
  ])

  const { env: readFailEnv } = createFakeEnv({ failDbRead: true })
  const readFailRes = await handleListSponsors(readFailEnv)
  assert.equal(readFailRes.status, 500)
})

test('worker router enforces HTTP methods, 404s unknown /api paths, and delegates static assets', async () => {
  const { env } = createFakeEnv()

  const methodNotAllowed = await worker.fetch(
    new Request('https://lollipopkit.com/api/sponsors', { method: 'POST' }),
    env,
  )
  assert.equal(methodNotAllowed.status, 405)
  assert.equal(methodNotAllowed.headers.get('Allow'), 'GET')

  const checkoutGet = await worker.fetch(
    new Request('https://lollipopkit.com/api/sponsor/checkout', { method: 'GET' }),
    env,
  )
  assert.equal(checkoutGet.status, 405)
  assert.equal(checkoutGet.headers.get('Allow'), 'POST')

  const webhookGet = await worker.fetch(
    new Request('https://lollipopkit.com/api/stripe/webhook', { method: 'GET' }),
    env,
  )
  assert.equal(webhookGet.status, 405)
  assert.equal(webhookGet.headers.get('Allow'), 'POST')

  const unknownApi = await worker.fetch(
    new Request('https://lollipopkit.com/api/donations', { method: 'GET' }),
    env,
  )
  assert.equal(unknownApi.status, 404)

  const assetRes = await worker.fetch(
    new Request('https://lollipopkit.com/sponsor', { method: 'GET' }),
    env,
  )
  assert.equal(assetRes.status, 200)
  assert.equal(await assetRes.text(), 'asset:/sponsor')
})
