export interface Env {
  ASSETS: Fetcher
  DB: D1Database
  CHECKOUT_RATE_LIMITER: RateLimit
  STRIPE_PRICE_ID: string
  STRIPE_API_KEY: string
  STRIPE_WEBHOOK_SECRET: string
  TURNSTILE_SECRET_KEY: string
  SITE_ORIGIN?: string
}
