<script lang="ts">
  import { onMount } from 'svelte'
  import LL from './i18n/i18n-svelte'
  import { activateLocale, chooseLocale, getInitialLocale } from './lib/i18n'
  import LanguageSelect from './lib/LanguageSelect.svelte'
  import {
    alipayUrl,
    formatSponsorAmount,
    sortSponsorshipsByAmount,
    sponsorships as staticSponsorships,
    supportEmail,
    turnstileSiteKey,
    type Sponsorship,
  } from './lib/sponsor'

  interface TurnstileApi {
    render(
      container: HTMLElement,
      options: {
        sitekey: string
        action: string
        execution: 'execute'
        appearance: 'interaction-only'
        callback: (token: string) => void
        'error-callback': () => void
        'expired-callback': () => void
        'timeout-callback': () => void
      },
    ): string
    execute(widgetId: string): void
    reset(widgetId: string): void
    remove(widgetId: string): void
  }

  declare global {
    interface Window {
      turnstile?: TurnstileApi
    }
  }

  type SponsorStatus = 'thanks' | 'checkoutError' | 'rateLimited' | null

  const TURNSTILE_SCRIPT_URL =
    'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

  const initialLocale = getInitialLocale()
  activateLocale(initialLocale)

  let submitting = $state(false)
  let status = $state<SponsorStatus>(null)
  let liveSponsorships = $state<Sponsorship[]>([])
  let turnstileHost = $state<HTMLDivElement | null>(null)

  let fetchSeq = 0
  let widgetId: string | null = null
  let scriptPromise: Promise<TurnstileApi> | null = null
  let pendingTokenResolve: ((token: string) => void) | null = null
  let pendingTokenReject: ((error: Error) => void) | null = null

  const isError = $derived(status === 'checkoutError' || status === 'rateLimited')
  const statusText = $derived.by(() => {
    if (status === 'thanks') return $LL.sponsor.thanks()
    if (status === 'rateLimited') return $LL.sponsor.rateLimited()
    if (status === 'checkoutError') return $LL.sponsor.checkoutError()
    return ''
  })

  const sortedSponsorships = $derived(
    sortSponsorshipsByAmount([...staticSponsorships, ...liveSponsorships]),
  )

  function isTrustedStripeCheckoutUrl(raw: string): boolean {
    const parsed = URL.parse(raw)
    return parsed !== null && parsed.protocol === 'https:' && parsed.hostname === 'checkout.stripe.com'
  }

  function loadTurnstileApi(): Promise<TurnstileApi> {
    if (window.turnstile) return Promise.resolve(window.turnstile)
    if (scriptPromise) return scriptPromise

    scriptPromise = new Promise<TurnstileApi>((resolve, reject) => {
      document
        .querySelectorAll<HTMLScriptElement>(`script[src="${TURNSTILE_SCRIPT_URL}"]`)
        .forEach((el) => el.remove())

      const script = document.createElement('script')
      script.src = TURNSTILE_SCRIPT_URL
      script.async = true
      script.defer = true

      const fail = (message: string) => {
        clearTimeout(timeout)
        script.remove()
        scriptPromise = null
        reject(new Error(message))
      }

      const timeout = setTimeout(() => fail('Turnstile script timeout'), 10_000)

      script.onload = () => {
        if (window.turnstile) {
          clearTimeout(timeout)
          resolve(window.turnstile)
        } else {
          fail('Turnstile failed to initialize')
        }
      }
      script.onerror = () => fail('Turnstile script failed')
      document.head.appendChild(script)
    })
    return scriptPromise
  }

  function rejectPendingToken(message: string): void {
    const reject = pendingTokenReject
    pendingTokenResolve = null
    pendingTokenReject = null
    reject?.(new Error(message))
  }

  async function requestTurnstileToken(): Promise<string> {
    const api = await loadTurnstileApi()
    if (!turnstileHost) throw new Error('Missing Turnstile mount container')

    if (!widgetId) {
      widgetId = api.render(turnstileHost, {
        sitekey: turnstileSiteKey,
        action: 'sponsor-checkout',
        execution: 'execute',
        appearance: 'interaction-only',
        callback: (token: string) => {
          const resolve = pendingTokenResolve
          pendingTokenResolve = null
          pendingTokenReject = null
          resolve?.(token)
        },
        'error-callback': () => rejectPendingToken('Turnstile challenge failed'),
        'expired-callback': () => rejectPendingToken('Turnstile token expired'),
        'timeout-callback': () => {
          if (widgetId) api.reset(widgetId)
          rejectPendingToken('Turnstile challenge timed out')
        },
      })
    } else {
      api.reset(widgetId)
    }

    const activeWidgetId = widgetId
    return new Promise<string>((resolve, reject) => {
      const timeout = setTimeout(() => {
        if (pendingTokenReject) {
          api.reset(activeWidgetId)
          rejectPendingToken('Turnstile timeout')
        }
      }, 60_000)

      pendingTokenResolve = (token) => {
        clearTimeout(timeout)
        resolve(token)
      }
      pendingTokenReject = (err) => {
        clearTimeout(timeout)
        reject(err)
      }
      api.execute(activeWidgetId)
    })
  }

  async function startStripeCheckout(): Promise<void> {
    if (submitting) return
    submitting = true
    status = null

    try {
      const turnstileToken = await requestTurnstileToken()
      const response = await fetch('/api/sponsor/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ turnstileToken }),
      })

      if (response.status === 429) {
        status = 'rateLimited'
        submitting = false
        return
      }

      const data = (await response.json().catch(() => ({}))) as { url?: string }
      if (!response.ok || typeof data.url !== 'string' || !isTrustedStripeCheckoutUrl(data.url)) {
        status = 'checkoutError'
        submitting = false
        return
      }

      window.location.assign(data.url)
    } catch {
      status = 'checkoutError'
      submitting = false
    }
  }

  async function fetchLiveSponsorships(signal?: AbortSignal): Promise<void> {
    const seq = ++fetchSeq
    try {
      const response = await fetch('/api/sponsors', {
        cache: 'no-store',
        signal,
      })
      if (!response.ok || seq !== fetchSeq) return
      const data = (await response.json()) as { sponsors?: unknown }
      if (!Array.isArray(data.sponsors) || seq !== fetchSeq) return
      liveSponsorships = data.sponsors.filter(
        (item): item is Sponsorship =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as Sponsorship).name === 'string' &&
          ((item as Sponsorship).currency === 'USD' || (item as Sponsorship).currency === 'CNY') &&
          typeof (item as Sponsorship).amount === 'number' &&
          Number.isFinite((item as Sponsorship).amount) &&
          (item as Sponsorship).amount > 0,
      )
    } catch {
      // Static historical list remains visible if the API is unreachable.
    }
  }

  onMount(() => {
    chooseLocale(initialLocale)

    const controller = new AbortController()
    const timers: ReturnType<typeof setTimeout>[] = []

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        submitting = false
        rejectPendingToken('Navigation restored from bfcache')
        if (widgetId && window.turnstile) {
          window.turnstile.reset(widgetId)
        }
        void fetchLiveSponsorships(controller.signal)
      }
    }
    window.addEventListener('pageshow', handlePageShow)

    const params = new URLSearchParams(window.location.search)
    const queryStatus = params.get('status')
    if (queryStatus === 'success') {
      status = 'thanks'
      params.delete('status')
      const next = params.toString()
      const cleanUrl = `${window.location.pathname}${next ? `?${next}` : ''}${window.location.hash}`
      history.replaceState(null, '', cleanUrl)
      timers.push(setTimeout(() => void fetchLiveSponsorships(controller.signal), 2000))
      timers.push(setTimeout(() => void fetchLiveSponsorships(controller.signal), 5000))
    } else if (queryStatus === 'cancel') {
      params.delete('status')
      const next = params.toString()
      const cleanUrl = `${window.location.pathname}${next ? `?${next}` : ''}${window.location.hash}`
      history.replaceState(null, '', cleanUrl)
    }

    void fetchLiveSponsorships(controller.signal)

    return () => {
      window.removeEventListener('pageshow', handlePageShow)
      rejectPendingToken('Component unmounted')
      controller.abort()
      for (const timer of timers) clearTimeout(timer)
      if (widgetId && window.turnstile) {
        window.turnstile.remove(widgetId)
        widgetId = null
      }
    }
  })

  $effect(() => {
    document.documentElement.lang = $LL.meta.lang()
    document.documentElement.dir = $LL.meta.dir()
    document.title = $LL.sponsor.title()
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', $LL.sponsor.description())
  })
</script>

<header class="site-nav">
  <a class="brand" href="/" dir="ltr">
    <img src="/favicon.png" alt="" width="22" height="22" />
    lollipopkit
  </a>
  <div class="nav-actions">
    <LanguageSelect />
  </div>
</header>

<main class="sponsor">
  <h1>{$LL.sponsor.heading()}</h1>
  <p class="sponsor-intro">{$LL.sponsor.intro()}</p>

  <div class="sponsor-links">
    <button
      class="btn btn-primary"
      type="button"
      disabled={submitting}
      onclick={startStripeCheckout}
    >
      {submitting ? $LL.sponsor.verifying() : 'Stripe'}
    </button>
    <a
      class="btn btn-secondary"
      href={alipayUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      {$LL.sponsor.alipay()}
    </a>
  </div>

  <div class="turnstile-slot" bind:this={turnstileHost}></div>

  <p
    class="sponsor-status"
    class:is-error={isError}
    role={isError ? 'alert' : 'status'}
    hidden={!statusText}
  >
    {statusText}
  </p>

  <p class="sponsor-note">
    {$LL.sponsor.notePrefix()}<a href={`mailto:${supportEmail}`} dir="ltr">{supportEmail}</a>{$LL.sponsor.noteSuffix()}
  </p>

  <h2>{$LL.sponsor.sponsors()}</h2>
  <ul class="sponsor-list">
    {#each sortedSponsorships as entry, index (index)}
      <li>
        <span dir="auto">{entry.name}</span>
        <span class="sponsor-amount" dir="ltr">
          {entry.currency} {formatSponsorAmount(entry.amount)}
        </span>
      </li>
    {/each}
  </ul>
</main>

<footer class="site-footer">
  <span dir="ltr">© 2026 lollipopkit</span>
  <div class="footer-links">
    <a href="/" dir="ltr">lollipopkit.com</a>
    <a href="https://github.com/lollipopkit">GitHub</a>
  </div>
</footer>
