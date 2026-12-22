<script lang="ts">
  import LL from '../i18n/i18n-svelte'
  import { supportEmail } from './sponsor'

  const github = 'https://github.com/lollipopkit'
  const blog = 'https://blog.lollipopkit.com'
  const status = 'https://up.lolli.tech'
  const cdn = 'https://cdn.lollipopkit.com'
</script>

<footer class="site-footer">
  <span dir="ltr">© 2026 LOLLIPOPKIT LLC</span>
  <div class="footer-links">
    <a href={github}>GitHub</a>
    <a href={blog}>{$LL.footer.blog()}</a>
    <a href={status}>{$LL.footer.status()}</a>
    <a href={cdn}>CDN</a>
    <a href="/sponsor">{$LL.footer.sponsor()}</a>
    <a href="/terms">{$LL.footer.terms()}</a>
    <a href="/privacy">{$LL.footer.privacy()}</a>
    <a href={`mailto:${supportEmail}`} dir="ltr">{supportEmail}</a>
  </div>
</footer>
