# lollipopkit.com

Home page for lollipopkit's projects: one place that introduces the apps and tools and
links out to each project's own site, repo and downloads.

Status: the page lists apps, tools and libraries (`src/lib/projects.ts`), filterable by
programming language and license and sortable by name (`src/lib/filters.ts`; the state is
kept in the `language` / `license` / `sort` query parameters). Sorting by stars or last
update was left out on purpose: it would need a GitHub API call at build time. Live at
`lollipopkit.com` (Cloudflare Worker + Static Assets + D1, see below). This file is the brief.

`privacy.html` (served at `/privacy`) is the privacy policy for the site and every app,
and the one the shared Google OAuth consent screen links to; `terms.html` (served at
`/terms`) covers the terms of service, refund policy, and cancellation policy for
LOLLIPOPKIT LLC. Both use one Markdown file per locale (`src/privacy/`, `src/terms/`),
rendered to HTML at build time by the `markdown-html` plugin in `vite.config.ts`; a
locale without a file falls back to `en.md`, which is authoritative. Only page titles and
descriptions are i18n keys. An app that accesses Google user data must be listed under
"Google user data" in every locale before it requests access; app-specific policies
(MFuse: `mfuse.lollipopkit.com/privacy.html`) are linked from `/privacy`.

The repo is also the GitHub profile repo, so the root `README.md` is the profile page.
Its project list, between the `projects:start` / `projects:end` markers, is generated
from `src/lib/projects.ts` and the English copy by `npm run readme`; `npm run check`
fails when it is out of date. Keep `src/lib/projects.ts` free of asset imports so Node
can load it. `avatars/` and `logos/` belong to the profile, not the site.

## Decisions

- **Stack** — same as the MMetrics and MFuse sites: Svelte 5 + Vite, typesafe-i18n,
  plain CSS (no Tailwind), npm with a committed lockfile. Start from
  `~/proj/mac-power-metric/website`, the leaner of the two (only svelte, vite,
  typesafe-i18n, typescript, @types/node); `~/proj/mfuse/website` carries unused deps.
- **Style** — aligned with the ServerBox / MosaicIt website family: Bricolage Grotesque
  (display) + Plus Jakarta Sans (body) + JetBrains Mono, plum-tinted neutrals with the
  ServerBox brand accent (`#880e4f` light / `#e8609c` dark), frosted sticky pill navigation,
  14px containers, pill buttons, light and dark via `prefers-color-scheme`. Per-project
  accent bars remain where they come from the project's own icon.
- **Locales** — `en` (base), `zh-CN`, `zh-TW`, `ja`, `ko`, `de`, `fr`, `es`, `pt`, `ru`,
  `hi`, `ar` (12 major global & developer languages). Copy from the MMetrics site:
  - `meta.dir` per locale; `ar` is RTL, so the page sets `<html dir>`.
  - Logical CSS properties (`inset-inline-end`, `padding-inline`, `text-align: start`),
    never hard-coded left/right.
  - Commands, URLs and code stay `dir="ltr"`.
  - `hi` / `ar` headings need `line-height: 1.35` and no negative letter-spacing.
  - Locale resolution matches on the language subtag (`es-MX` → `es`).
  - Regenerate `src/i18n/` with `npm run typesafe-i18n` (`scripts/i18n.ts` points the
    generator at `@typescript/typescript6`, since TypeScript 7 has no compiler API).
    Non-native translations should be marked for review.
- **No fabricated content** — no testimonials, no invented numbers. Star counts and
  similar figures change; fetch them at build time or leave them out.

## Content

### Apps and tools

| Project | Repo | Site | What it is |
|---------|------|------|------------|
| ServerBox | [flutter_server_box](https://github.com/lollipopkit/flutter_server_box) | [serverbox.lollipopkit.com](https://serverbox.lollipopkit.com) | Server status and toolbox: SSH terminal, SFTP, Docker, processes, systemd, charts. Flutter; iOS, Android, desktop. Flagship. |
| MosaicIt | [mosaic_it](https://github.com/lollipopkit/mosaic_it) | [mosaic.lollipopkit.com](https://mosaic.lollipopkit.com) | On-device privacy redaction for screenshots and photos without OCR or network access. Flutter + Rust; iOS, Android, desktop. |
| LLMBox | [flutter_gpt_box](https://github.com/lollipopkit/flutter_gpt_box) | — | Third-party client for the Anthropic/OpenAI/Gemini API. Flutter. Formerly GPTBox. |
| MMetrics | [MMetrics](https://github.com/lollipopkit/MMetrics) | [mmetrics.lollipopkit.com](https://mmetrics.lollipopkit.com) | Apple Silicon system monitor for the menu bar. Swift, macOS. |
| MFuse | [mfuse](https://github.com/lollipopkit/mfuse) | [mfuse.lollipopkit.com](https://mfuse.lollipopkit.com) | Mount SFTP, S3, WebDAV, SMB, FTP, NFS, Google Drive in Finder via File Provider. Swift, macOS. |
| lk | [lk](https://github.com/lollipopkit/lk) | [lang.lollipopkit.com](https://lang.lollipopkit.com) | A lightweight programming language written in Rust. |
| exedev-cli | [exedev-cli](https://github.com/lollipopkit/exedev-cli) | — | Unofficial CLI for exe.dev. Rust. |
| Liquid Glass | [liquid-glass](https://github.com/lollipopkit/liquid-glass) | [liquid-glass.lollipopkit.com](https://liquid-glass.lollipopkit.com) | Liquid glass / refraction effects for React, Svelte, Vue. |

On the page, ServerBox, MosaicIt, MMetrics, MFuse and LLMBox are **Apps** (cards with icons); the
rest are **Tools** (compact cards, no icon — none of those repos has one).

`src/lib/projects.ts` also lists other public, non-archived repos that are usable tools or
libraries. Forks count only when published under their own name (pub.dev publisher
`lpkt.cn`, crates.io / npm user `lollipopkit`): `gh repo list --source` misses them, so check
the registries too. Left out on purpose:

- Removed by the owner: cc-plugins, shtg, flounder, fl_codepush_box, polyglot-ci,
  ai_merge_action, app_dist, nano-db, gcwd, sophon-bm1688-debian, riverpod_reg,
  example_gen, apple_machine_ids.dart, mcp.dart, boa.dart, lru.dart, async_queue.dart,
  dash_lru.rs, gqcl, nano-db-sdk-go, go-lru-cacher, go-var-listener, gommon,
  sysinfo-api-mcp, icons_finder, code_prompt.rs, fl_build, fvck_adb_mDNS,
  Gogs-auto-night-theme, gitea-custom, color-inverter, miwifi_auto_get_real_public_ip,
  ServerBox Monitor, or-models-compare (ORMC), pi-ui-finetune, pi-tab-follow-up,
  term, fl_magnetic.
- Data repos that only feed ServerBox (`shellbox-rootfs`, `ipgeo-shards`),
  `trailbase.skill` (included in `agent-skills`), `gu` (no README), and config repos
  (`dotfiles`, `nvim-cfg`, homebrew taps).

Each project's icon lives in its repo (e.g. MMetrics: `assets/icon/icon.svg`); copy
them in rather than hot-linking, and prefer SVG where the project has one. Copied so far,
into `src/assets/icons/`:

- ServerBox — `assets/app_icon.png` (artwork only), put on a tile by `scripts/tile-icon.py`
  with content scale 0.66. Its macOS icon has a plain white tile with no edge, which
  disappears on a white page.
- MosaicIt — derived from `website/public/app_icon.png` (1024px full-bleed mosaic), masked to
  Apple's 824px rounded-square tile with a drop shadow and 1px inner border.
- MMetrics — `assets/icon/icon.svg`.
- GPTBox — `assets/app_icon.png` (artwork only), put on a tile by `scripts/tile-icon.py`
  with content scale 0.62. Its macOS icon is still the Flutter placeholder.
- MFuse — the app icon ships without an alpha channel, so `scripts/mfuse-icon.py` cuts
  it out of `app_icon_512x512@2x.png`. `website/public/favicon.svg` in that repo is the
  Vite logo; do not use it. Likewise ServerBox's `docs/public/favicon.svg` is the Starlight
  default.

The site's own icon is `public/favicon.png` (180px, also the `apple-touch-icon`).

Project data (links, tags, accents) is in `src/lib/projects.ts`; copy is in
`src/i18n/<locale>/index.ts`.

### Libraries (short list)

Dart: fl_lib, redfish, image_hash, webdav_client_plus (a fork, published
under its own name). Rust: ntex-basicauth,
ntex-ratelimiter, qcl. Go: exa. JavaScript: sea-glass.

A library links to its pub.dev / crates.io page only when that page is this repo's
package; check the registry's repository field before linking, since short names are often
someone else's.

### Links kept from the current root page

The footer links GitHub (https://github.com/lollipopkit), the blog
(https://blog.lollipopkit.com), the status page (https://up.lolli.tech, Uptimer; its source
is private) and the CDN (https://cdn.lollipopkit.com, the old root page with the downloads).
The owner chose not to link the LGBT+ Avatar Gen (https://tsag.lpkt.cn) or JWT
(https://jwt.lpkt.cn) sites that the current root page lists.

The old download paths, `/serverbox` and `/gptbox`, redirect to the CDN (see below).

`sponsor.html` (served at `/sponsor`; `/donate` redirects here with 301) replaces the
CDN's old donate page. Historical sponsorships (stored as `Sponsorship[]` with `name`,
`currency`, integer `amountCents`, and `comment`) and the Alipay link live in
`src/lib/sponsor.ts` (shared schema in `src/lib/sponsor-types.ts`). Clicking Stripe runs
invisible Cloudflare Turnstile verification plus per-IP rate limiting
(`CHECKOUT_RATE_LIMITER`, 5 req/min) on `POST /api/sponsor/checkout`, which creates a
one-time Stripe Checkout Session backed by a custom-amount USD Price ($1–$10,000, no
preset) and optional `sponsor_name` and `sponsor_comment` custom fields (compatible with
Stripe Managed Payments). Completed sponsorships are recorded into D1 via
`POST /api/stripe/webhook` (`checkout.session.completed` and
`checkout.session.async_payment_succeeded`) and merged on the client from
`GET /api/sponsors`.
A zone Redirect Rule sends `cdn.lollipopkit.com/donate` and everything under it to
`https://lollipopkit.com/sponsor` (301), so old links in apps and READMEs land here.

To confirm with the owner before listing: `ipgeo.lollipopkit.com` (the ipgeo-shards data,
Pages project `ipgeo-shards`).

## Domain and deployment

Target: `lollipopkit.com` (root).

The root used to be a proxied CNAME to `cdn.lolli.tech`, an nginx server that also served
`/serverbox/`, `/gptbox/` and `/donate/` (download files). Those files are also on
`cdn.lollipopkit.com`, so `public/_redirects` sends the old download paths there with a
301, and sends `/donate` to `/sponsor` with a 301. The
old root page linked nothing else under `lollipopkit.com`, and no local repo references
a bare `lollipopkit.com/<path>`.

Deployed as a single Cloudflare Worker (`lollipopkit`) with Workers Static Assets
(`dist/` via `wrangler.jsonc`, `run_worker_first: ["/api/*"]`), D1 (`lollipopkit-donate`,
migrations in `migrations/`), and Workers Rate Limiting (`CHECKOUT_RATE_LIMITER`).
Custom domains: `lollipopkit.com` and `lolli.tech`.
`.node-version` pins Node 24 for the build: `npm run readme` / `check` run
`scripts/readme.ts` with Node's built-in type stripping.
Required Worker secrets (stored in 1Password `Dev`):
- `STRIPE_API_KEY` (`Dev/lollipopkit-com-sponsor-stripe-live-key`, restricted `rk_` with `Checkout Sessions: Write`)
- `STRIPE_WEBHOOK_SECRET` (`Dev/lollipopkit-com-sponsor-stripe-webhook-secret`)
- `TURNSTILE_SECRET_KEY` (`Dev/lollipopkit-com-sponsor-turnstile-secret`)
`www.lollipopkit.com` is a proxied CNAME that a zone Redirect Rule sends to
`https://lollipopkit.com` (301, path and query kept).
Cloudflare credentials are in 1Password: the API Credential `Dev/cloudflare` (`credential`,
`account-id`); pass them through env vars, never print them.

## Develop

```bash
npm install && npm run dev
npm run db:migrate:local
npm run dev:worker # serves built dist/ + /api/* against local D1
npm test           # worker unit tests
npm run check      # tsc against app/node/worker/test tsconfigs, README project list up to date
npm run readme     # regenerate the README project list
npm run build      # check + vite build
npm run deploy     # build + db:migrate:remote + wrangler deploy
```

Regenerating `src/i18n/` and checking `.svelte` files both need pinned tools run from
outside the project; follow `website/README.md` in the MMetrics repo. New keys go into
`src/i18n/en/index.ts` first.
