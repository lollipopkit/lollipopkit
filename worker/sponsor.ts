import Stripe from 'stripe'
import { Currency, isCurrency, type Sponsorship } from '../src/lib/sponsor-types.ts'
import type { Env } from './env.ts'

const STRIPE_API_VERSION = '2026-12-16.endive' as const
const INTEGRATION_IDENTIFIER = 'lollipopkit_sponsor_krmvxqpt'
const SPONSOR_METADATA_SOURCE = 'lollipopkit-sponsor'
const SPONSOR_NAME_FIELD_KEY = 'sponsor_name'
const SPONSOR_COMMENT_FIELD_KEY = 'sponsor_comment'
const TURNSTILE_ACTION = 'sponsor-checkout'
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

const MIN_AMOUNT_CENTS = 100
const MAX_NAME_LENGTH = 32
const MAX_COMMENT_LENGTH = 120
const MAX_CHECKOUT_BODY_BYTES = 4096
const MAX_WEBHOOK_BODY_BYTES = 262_144
const DEFAULT_SPONSOR_NAME = 'Anonymous'

const ALLOWED_PROD_HOSTS = new Set(['lollipopkit.com', 'lolli.tech'])
const CONTROL_CHARS_PATTERN = /[\p{Cc}\p{Cf}]/gu

const subtleCrypto = Stripe.createSubtleCryptoProvider()

export interface SponsorDeps {
  createStripeClient?: (apiKey: string) => Stripe
  fetchImpl?: typeof fetch
}

function defaultCreateStripeClient(apiKey: string): Stripe {
  return new Stripe(apiKey, {
    apiVersion: STRIPE_API_VERSION,
    httpClient: Stripe.createFetchHttpClient(),
  })
}

export function jsonResponse(
  body: unknown,
  status = 200,
  extraHeaders?: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  })
}

async function readTextWithLimit(request: Request, maxBytes: number): Promise<string | null> {
  const contentLength = request.headers.get('content-length')
  if (contentLength !== null) {
    const declared = Number(contentLength)
    if (Number.isFinite(declared) && declared > maxBytes) {
      return null
    }
  }

  if (!request.body) {
    return ''
  }

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let totalBytes = 0

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      totalBytes += value.byteLength
      if (totalBytes > maxBytes) {
        await reader.cancel()
        return null
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }

  const combined = new Uint8Array(totalBytes)
  let offset = 0
  for (const chunk of chunks) {
    combined.set(chunk, offset)
    offset += chunk.byteLength
  }
  return new TextDecoder().decode(combined)
}

function isLocalHostname(hostname: string): boolean {
  return hostname === 'localhost' || hostname === '127.0.0.1'
}

function resolveTrustedOrigin(request: Request, env: Env): URL | null {
  const requestUrl = new URL(request.url)

  let allowedUrl: URL | null = null
  if (env.SITE_ORIGIN) {
    allowedUrl = URL.parse(env.SITE_ORIGIN)
  } else if (isLocalHostname(requestUrl.hostname)) {
    allowedUrl = requestUrl
  } else if (requestUrl.protocol === 'https:' && ALLOWED_PROD_HOSTS.has(requestUrl.hostname)) {
    allowedUrl = requestUrl
  }

  if (!allowedUrl) return null

  const headerOrigin = request.headers.get('origin')
  if (!headerOrigin) {
    return isLocalHostname(requestUrl.hostname) ? allowedUrl : null
  }
  if (headerOrigin === allowedUrl.origin) {
    return allowedUrl
  }

  const parsedHeader = URL.parse(headerOrigin)
  if (
    parsedHeader &&
    isLocalHostname(requestUrl.hostname) &&
    isLocalHostname(parsedHeader.hostname) &&
    parsedHeader.protocol === 'http:'
  ) {
    return parsedHeader
  }

  return null
}

function isJsonContentType(header: string | null): boolean {
  if (!header) return false
  return header.split(';', 1)[0].trim().toLowerCase() === 'application/json'
}

interface TurnstileVerifyResponse {
  success: boolean
  action?: string
  hostname?: string
}

async function verifyTurnstileToken(
  token: string,
  expectedHostname: string,
  remoteIp: string | null,
  env: Env,
  fetchImpl: typeof fetch,
): Promise<boolean> {
  const form = new URLSearchParams()
  form.set('secret', env.TURNSTILE_SECRET_KEY)
  form.set('response', token)
  if (remoteIp) {
    form.set('remoteip', remoteIp)
  }

  try {
    const response = await fetchImpl(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form.toString(),
      signal: AbortSignal.timeout(5_000),
    })
    if (!response.ok) return false

    const data = (await response.json()) as TurnstileVerifyResponse
    if (!data.success) return false
    if (data.action !== TURNSTILE_ACTION) return false
    if (typeof data.hostname !== 'string' || data.hostname.length === 0) return false

    const actualHost = data.hostname.toLowerCase()
    const expectedHost = expectedHostname.toLowerCase()
    if (actualHost !== expectedHost) {
      // Allow localhost/127.0.0.1 pairing during local development.
      if (!(isLocalHostname(expectedHost) && isLocalHostname(actualHost))) {
        return false
      }
    }
    return true
  } catch {
    return false
  }
}

export async function handleCreateCheckout(
  request: Request,
  env: Env,
  deps: SponsorDeps = {},
): Promise<Response> {
  if (!env.STRIPE_API_KEY || !env.STRIPE_PRICE_ID || !env.TURNSTILE_SECRET_KEY) {
    return jsonResponse({ error: 'Stripe checkout is not configured' }, 503)
  }

  const trustedUrl = resolveTrustedOrigin(request, env)
  if (!trustedUrl) {
    return jsonResponse({ error: 'Forbidden origin' }, 403)
  }

  if (!isJsonContentType(request.headers.get('content-type'))) {
    return jsonResponse({ error: 'Expected application/json' }, 415)
  }

  const clientIp = request.headers.get('cf-connecting-ip')?.trim() || 'unknown'
  const { success: withinLimit } = await env.CHECKOUT_RATE_LIMITER.limit({
    key: `sponsor:${clientIp}`,
  })
  if (!withinLimit) {
    return jsonResponse({ error: 'Too many requests' }, 429, { 'Retry-After': '60' })
  }

  const rawBody = await readTextWithLimit(request, MAX_CHECKOUT_BODY_BYTES)
  if (rawBody === null) {
    return jsonResponse({ error: 'Payload too large' }, 413)
  }

  let payload: unknown
  try {
    payload = JSON.parse(rawBody)
  } catch {
    return jsonResponse({ error: 'Invalid JSON' }, 400)
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return jsonResponse({ error: 'Invalid request body' }, 400)
  }

  const { turnstileToken } = payload as Record<string, unknown>
  if (
    typeof turnstileToken !== 'string' ||
    turnstileToken.length < 10 ||
    turnstileToken.length > 2048
  ) {
    return jsonResponse({ error: 'Verification required' }, 400)
  }

  const verified = await verifyTurnstileToken(
    turnstileToken,
    trustedUrl.hostname,
    clientIp === 'unknown' ? null : clientIp,
    env,
    deps.fetchImpl ?? fetch,
  )
  if (!verified) {
    return jsonResponse({ error: 'Verification failed' }, 403)
  }

  try {
    const stripe = (deps.createStripeClient ?? defaultCreateStripeClient)(env.STRIPE_API_KEY)
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      submit_type: 'pay',
      line_items: [
        {
          price: env.STRIPE_PRICE_ID,
          quantity: 1,
        },
      ],
      custom_fields: [
        {
          key: SPONSOR_NAME_FIELD_KEY,
          label: { type: 'custom', custom: 'Display name' },
          type: 'text',
          optional: true,
          text: { maximum_length: MAX_NAME_LENGTH },
        },
        {
          key: SPONSOR_COMMENT_FIELD_KEY,
          label: { type: 'custom', custom: 'Comment' },
          type: 'text',
          optional: true,
          text: { maximum_length: MAX_COMMENT_LENGTH },
        },
      ],
      success_url: `${trustedUrl.origin}/sponsor?status=success`,
      cancel_url: `${trustedUrl.origin}/sponsor?status=cancel`,
      metadata: {
        source: SPONSOR_METADATA_SOURCE,
      },
      integration_identifier: INTEGRATION_IDENTIFIER,
    })

    if (!session.url) {
      return jsonResponse({ error: 'Failed to create checkout session' }, 502)
    }

    return jsonResponse({ url: session.url })
  } catch (err) {
    console.error('stripe checkout session creation failed', {
      type: err instanceof Stripe.errors.StripeError ? err.type : 'unknown',
      code: err instanceof Stripe.errors.StripeError ? err.code : undefined,
      param: err instanceof Stripe.errors.StripeError ? err.param : undefined,
      statusCode: err instanceof Stripe.errors.StripeError ? err.statusCode : undefined,
    })
    return jsonResponse({ error: 'Unable to start checkout' }, 502)
  }
}

function normalizeTextField(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return ''
  const cleaned = value
    .replace(/\s+/g, ' ')
    .replace(CONTROL_CHARS_PATTERN, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (cleaned.length === 0) return ''
  const chars = Array.from(cleaned)
  return chars.length > maxLength ? chars.slice(0, maxLength).join('').trim() : cleaned
}

export function normalizeSponsorName(value: unknown): string {
  return normalizeTextField(value, MAX_NAME_LENGTH) || DEFAULT_SPONSOR_NAME
}

export function normalizeSponsorComment(value: unknown): string {
  return normalizeTextField(value, MAX_COMMENT_LENGTH)
}

function extractCustomTextField(
  session: Stripe.Checkout.Session,
  fieldKey: string,
): string | undefined {
  const field = session.custom_fields?.find((item) => item.key === fieldKey)
  if (field?.text?.value) {
    return field.text.value
  }
  const metadataValue = session.metadata?.[fieldKey]
  return typeof metadataValue === 'string' && metadataValue.length > 0 ? metadataValue : undefined
}

function extractSponsorName(session: Stripe.Checkout.Session): string {
  return normalizeSponsorName(extractCustomTextField(session, SPONSOR_NAME_FIELD_KEY))
}

function extractSponsorComment(session: Stripe.Checkout.Session): string {
  return normalizeSponsorComment(extractCustomTextField(session, SPONSOR_COMMENT_FIELD_KEY))
}

function isSponsorSession(session: Stripe.Checkout.Session): boolean {
  return session.metadata?.source === SPONSOR_METADATA_SOURCE
}

async function recordPaidSponsorship(session: Stripe.Checkout.Session, env: Env): Promise<boolean> {
  if (!isSponsorSession(session)) {
    return false
  }
  if (session.mode !== 'payment' || session.payment_status !== 'paid') {
    return false
  }
  if (session.currency?.toUpperCase() !== 'USD') {
    return false
  }
  if (
    typeof session.amount_total !== 'number' ||
    !Number.isInteger(session.amount_total) ||
    session.amount_total < MIN_AMOUNT_CENTS
  ) {
    return false
  }

  const displayName = extractSponsorName(session)
  const comment = extractSponsorComment(session)
  const createdAt =
    typeof session.created === 'number' && Number.isInteger(session.created)
      ? session.created
      : Math.floor(Date.now() / 1000)

  await env.DB.prepare(
    `INSERT OR IGNORE INTO sponsors (id, name, currency, amount_cents, comment, created_at)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6)`,
  )
    .bind(session.id, displayName, Currency.USD, session.amount_total, comment, createdAt)
    .run()

  return true
}

export async function handleStripeWebhook(request: Request, env: Env): Promise<Response> {
  if (!env.STRIPE_WEBHOOK_SECRET) {
    return jsonResponse({ error: 'Webhook is not configured' }, 503)
  }

  const signature = request.headers.get('stripe-signature')
  if (!signature) {
    return jsonResponse({ error: 'Missing Stripe signature' }, 400)
  }

  const rawBody = await readTextWithLimit(request, MAX_WEBHOOK_BODY_BYTES)
  if (rawBody === null) {
    return jsonResponse({ error: 'Payload too large' }, 413)
  }

  let event: Stripe.Event
  try {
    event = await Stripe.webhooks.constructEventAsync(
      rawBody,
      signature,
      env.STRIPE_WEBHOOK_SECRET,
      undefined,
      subtleCrypto,
    )
  } catch {
    return jsonResponse({ error: 'Invalid webhook signature' }, 400)
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed':
      case 'checkout.session.async_payment_succeeded': {
        const session = event.data.object as Stripe.Checkout.Session
        await recordPaidSponsorship(session, env)
        break
      }
      case 'checkout.session.async_payment_failed': {
        const session = event.data.object as Stripe.Checkout.Session
        if (isSponsorSession(session)) {
          console.warn('stripe async payment failed', { sessionId: session.id })
        }
        break
      }
      default:
        break
    }
  } catch (err) {
    console.error('failed to persist stripe webhook event', {
      eventId: event.id,
      type: event.type,
      message: err instanceof Error ? err.message : 'unknown',
    })
    return jsonResponse({ error: 'Failed to process event' }, 500)
  }

  return jsonResponse({ received: true })
}

interface SponsorRow {
  name: string
  currency: string
  amount_cents: number
  comment: string | null
}

export async function handleListSponsors(env: Env): Promise<Response> {
  try {
    const result = await env.DB.prepare(
      `SELECT name, currency, amount_cents, comment
       FROM sponsors
       ORDER BY created_at ASC, id ASC`,
    ).all<SponsorRow>()

    const sponsors: Sponsorship[] = result.results.map((row) => ({
      name: row.name,
      currency: isCurrency(row.currency) ? row.currency : Currency.USD,
      amountCents: row.amount_cents,
      comment: row.comment ?? '',
    }))

    return jsonResponse({ sponsors })
  } catch (err) {
    console.error('failed to query sponsors', {
      message: err instanceof Error ? err.message : 'unknown',
    })
    return jsonResponse({ error: 'Failed to load sponsors' }, 500)
  }
}
