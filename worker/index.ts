import type { Env } from './env.ts'
import {
  handleCreateCheckout,
  handleListSponsors,
  handleStripeWebhook,
  jsonResponse,
} from './sponsor.ts'

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)

    if (url.pathname === '/api/sponsors') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: 'Method not allowed' }, 405, { Allow: 'GET' })
      }
      return handleListSponsors(env)
    }

    if (url.pathname === '/api/sponsor/checkout') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: 'Method not allowed' }, 405, { Allow: 'POST' })
      }
      return handleCreateCheckout(request, env)
    }

    if (url.pathname === '/api/stripe/webhook') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: 'Method not allowed' }, 405, { Allow: 'POST' })
      }
      return handleStripeWebhook(request, env)
    }

    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      return jsonResponse({ error: 'Not found' }, 404)
    }

    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>
