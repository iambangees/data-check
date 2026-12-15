# DataCheck Naija — setup steps

## Abubakar does
1. Create empty public GitHub repo **`data-check`** (no README).
2. Create bot in BotFather — suggested username **@DataCheckNaijaBot**
   (if taken, tell Muse the exact username; site link + docs get updated).
   Set pfp/description/about/menu button (label `📶 Compare`,
   URL `https://iambangees.github.io/data-check/`).
3. In Cloudflare, set Worker secrets himself: **BOT_TOKEN** (from BotFather,
   never paste in chat). SETUP_KEY + WEBHOOK_SECRET are generated/set via
   browser with his go-ahead, like PrepNaija.

## Muse does (after repo + bot exist)
1. Push main + gh-pages subtree; verify live site.
2. Cloudflare: create KV namespace `data-check-game`, fill id into
   wrangler.toml, Git-connect Worker `data-check-bot`
   (production branch **main**, root `/`, deploy `npx wrangler deploy`).
3. Vercel relay project `data-check-api` (root directory `proxy`,
   import via `/tree/main`).
4. Run `/setup?key=<SETUP_KEY>` — registers webhook (secret_token) + commands.
5. Add to Bangees hub data.js + services count; single hub footer link
   already in the app.

## Data updates
Re-verify prices against SOURCES.md pages, update `site/data.js` +
`DATA_VERSION`, bump SW, push. Then alert sweep:
`https://data-check-bot.iambangees.workers.dev/setup?key=<SETUP_KEY>&alerts=1`
