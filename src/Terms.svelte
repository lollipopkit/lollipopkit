<script lang="ts">
  import { onMount } from 'svelte'
  import LL, { locale } from './i18n/i18n-svelte'
  import { activateLocale, chooseLocale, getInitialLocale } from './lib/i18n'
  import LanguageSelect from './lib/LanguageSelect.svelte'
  import SiteFooter from './lib/SiteFooter.svelte'

  // One Markdown file per locale, rendered to HTML at build time (see vite.config.ts).
  // A locale without its own translation falls back to English, which is authoritative.
  const docs = import.meta.glob<string>('./terms/*.md', { eager: true, import: 'default' })
  const content = $derived(docs[`./terms/${$locale}.md`] ?? docs['./terms/en.md'])

  const initialLocale = getInitialLocale()
  activateLocale(initialLocale)

  onMount(() => {
    chooseLocale(initialLocale)
  })

  $effect(() => {
    document.documentElement.lang = $LL.meta.lang()
    document.documentElement.dir = $LL.meta.dir()
    document.title = $LL.terms.title()
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', $LL.terms.description())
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

<main class="policy">
  {@html content}
</main>

<SiteFooter />
